"""Build the search index the app searches in the browser: every verse of the World English Bible, the prayers,
saints, Christian literature, weekly lessons, feasts and book introductions.

GitHub Pages serves only files, so the index is made ahead of time here and saved as public/search/index.json.
The app (src/lib/search.js) ranks it with BM25. Search by meaning is approximated with TOPICS below: a question
like "How do I overcome fear?" also looks for "afraid", "courage", "dismayed" and the like.

Run with `npm run search-index` (it exports the app's content first). Needs only Python 3's standard library.
"""
import gzip
import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / 'tools' / 'data' / 'web.json.gz'
CONTENT = ROOT / 'tools' / 'data' / 'content.json'
OUT = ROOT / 'public' / 'search' / 'index.json'

STOP = set("""a about above after again against all am an and any are as at be because been before being below between both but by
can could did do does doing down during each few for from further had has have having he her here hers herself him himself his how i if in
into is it its itself just me more most my myself no nor not now of off on once only or other our ours ourselves out over own same she should
so some such than that the their theirs them themselves then there these they this those through to too under until up very was we were what
when where which while who whom why will with would you your yours yourself yourselves unto thee thou thy thine ye shall hath doth also o
upon said says say one two let may might us""".split())

# Words that mean much the same, so a question finds passages that never use its exact words. Each line is a topic:
# a search for any word in it also looks for the others, at a lower weight.
TOPICS = [
    'fear afraid frightened terror dismayed courage courageous anxious anxiety worry worried trouble troubled',
    'peace rest calm quiet still stillness',
    'grief grieve mourn mourning sorrow weep tears comfort comforted',
    'death die died dead departed grave resurrection raised',
    'forgive forgiveness forgiven pardon mercy merciful repent repentance',
    'sin sins sinner transgression iniquity wickedness evil',
    'love loved loving beloved charity',
    'hope trust faith believe faithful',
    'pray prayer prayers praying supplication intercession',
    'sick sickness illness disease heal healing healed health physician',
    'money poor poverty riches rich wealth debt bread daily need provide',
    'work labor job study school wisdom understanding knowledge',
    'marriage married husband wife family children child son daughter parents',
    'anger angry wrath rage temper',
    'temptation tempted tempt trial tested testing',
    'joy rejoice glad gladness happy blessed',
    'thanks thank thanksgiving grateful gratitude praise',
    'strength strong strengthen power weak weakness',
    'light darkness lamp night',
    'shepherd sheep flock lamb',
    'protect protection refuge shield fortress safe safety deliver',
    'lonely alone forsaken abandoned',
    'travel journey road way sea',
    'saint saints holy martyr martyrs',
]

KIND = {'bible': 'Scripture', 'prayer': 'Prayer', 'saint': 'Saint', 'story': 'Literature', 'proof': 'Proof', 'lesson': 'Lesson', 'feast': 'Feast', 'intro': 'Book'}


def stem(w):
    """A light English stemmer: enough to match fear/fears/feared/fearing, not a full Porter stemmer."""
    for suf, rep in (('iness', 'y'), ('ies', 'y'), ('ied', 'y'), ('ing', ''), ('ed', ''), ('ly', ''), ('es', ''), ('s', '')):
        if w.endswith(suf) and len(w) - len(suf) >= 3:
            w = w[: len(w) - len(suf)] + rep
            break
    if len(w) > 4 and w[-1] == w[-2] and w[-1] not in 'ls':
        w = w[:-1]
    return w


def tokens(text):
    text = flat(text)
    out = []
    for w in re.findall(r"[a-z]+(?:'[a-z]+)?", text.lower().replace('’', "'")):
        w = w.split("'")[0]
        if len(w) > 1 and w not in STOP:
            out.append(stem(w))
    return out


def verse_number(n):
    m = re.match(r'\d+', str(n))
    return int(m.group()) if m else 0


def bible_docs():
    bible = json.loads(gzip.open(WEB).read().decode('utf8'))
    for book, chapters in bible.items():
        for ch, paras in chapters.items():
            verses = defaultdict(list)
            for _kind, segs in paras:
                for n, text in segs:
                    v = verse_number(n)
                    if v > 0:
                        verses[v].append(text)
            for v, parts in verses.items():
                yield {'k': 'bible', 'title': f'{book} {ch}:{v}', 'url': f'#bible/{book}/{ch}', 'text': ' '.join(parts)}


def content_docs():
    c = json.loads(CONTENT.read_text(encoding='utf8'))
    for p in c['prayers']:
        yield {'k': 'prayer', 'title': p['title'], 'url': f"#pray/prayer/{p['id']}", 'text': p['text'], 'more': f"{p['origin']} {p['saint']} {p['how']}"}
    for s in c['saints']:
        yield {'k': 'saint', 'title': s['name'], 'url': f"#saints/saint/{s['id']}", 'text': s['blurb'] or s['life'], 'more': f"{s['kind']} {s['place']} {s['life']} {s['known']}"}
    for s in c['stories']:
        yield {'k': 'story', 'title': s['title'], 'url': f"#stories/story/{s['id']}", 'text': s['story'], 'more': f"{s['kindLabel']} {s['scripture']}"}
    for p in c.get('proofs', []):
        yield {'k': 'proof', 'title': p['title'], 'url': f"#proof/find/{p['id']}", 'text': p['summary'], 'more': f"{p['kindLabel']} {p['confirms']} {p['by']} {p['where']}"}
    for lesson in c['lessons']:
        yield {'k': 'lesson', 'title': f"Week {lesson['week']}: {lesson['title']}", 'url': f"#read/week/{lesson['week']}", 'text': lesson['text']}
    for f in c['feasts']:
        yield {'k': 'feast', 'title': f['name'], 'url': '#calendar', 'text': f['text']}
    for i in c['intros']:
        yield {'k': 'intro', 'title': f"The book of {i['book']}", 'url': f"#bible/{i['book']}/1", 'text': i['text']}


def flat(x):
    return ' '.join(flat(y) for y in x) if isinstance(x, (list, tuple)) else str(x or '')


def snippet(text, n=220):
    text = flat(text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text if len(text) <= n else text[: n - 1].rsplit(' ', 1)[0] + '…'


def encode(post):
    """A word's entries as a short list: each entry is the gap from the previous entry's number, followed, only when
    the word's weight there is not 1, by minus ten times that weight. src/lib/search.js reads it back."""
    out, last = [], 0
    for i, w in sorted(post.items()):
        out.append(i - last)
        last = i
        if w != 1:
            out.append(-round(w * 10))
    return out


def build():
    docs, postings = [], defaultdict(dict)
    lengths = []
    for d in [*content_docs(), *bible_docs()]:
        i = len(docs)
        docs.append([d['k'], d['title'], d['url'], snippet(d['text'], 400 if d['k'] == 'bible' else 220)])
        weights = defaultdict(float)
        for t in tokens(d['title']):
            weights[t] += 3
        for t in tokens(d['text']):
            weights[t] += 1
        for t in tokens(d.get('more', '')):
            weights[t] += 0.5
        for t, w in weights.items():
            postings[t][i] = round(w, 1)
        lengths.append(round(sum(weights.values()), 1))
    topics = [sorted({stem(w) for w in line.split()}) for line in TOPICS]
    index = {
        'note': 'Built by tools/build_search_index.py from the World English Bible and the app\'s content. Do not edit by hand.',
        'kinds': KIND,
        'docs': docs,
        'lengths': lengths,
        'terms': {t: encode(p) for t, p in postings.items()},
        'topics': topics,
        'stop': sorted(STOP),
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(index, separators=(',', ':'), ensure_ascii=False), encoding='utf8')
    by = defaultdict(int)
    for d in docs:
        by[d[0]] += 1
    print(f'Wrote {OUT.relative_to(ROOT)}: {len(docs)} entries ({", ".join(f"{v} {k}" for k, v in sorted(by.items()))}), '
          f'{len(postings)} words, {OUT.stat().st_size // 1024} KB')


if __name__ == '__main__':
    build()
