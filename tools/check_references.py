"""Check every Scripture reference in the app's content against the World English Bible: that the book exists, and
that the chapter and verses are really there. It reads the saints, prayers, literature, lessons and feasts
(exported by tools/export_content.mjs) and prints each reference it cannot find.

Run with `npm run check-refs`. Exits with 1 if any reference is wrong, so it can run in a test or a GitHub Action.
Needs only Python 3's standard library.
"""
import gzip
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BIBLE = json.loads(gzip.open(ROOT / 'tools' / 'data' / 'web.json.gz').read().decode('utf8'))
CONTENT = json.loads((ROOT / 'tools' / 'data' / 'content.json').read_text(encoding='utf8'))

# Other names the content uses for a book, and the WEB's name for it.
ALIASES = {'Psalm': 'Psalms', 'Song of Solomon': 'Song of Songs', 'Wisdom of Solomon': 'Wisdom', 'Ecclesiasticus': 'Sirach',
           'Revelations': 'Revelation', '1 Kingdoms': '1 Samuel', '2 Kingdoms': '2 Samuel', '3 Kingdoms': '1 Kings',
           '4 Kingdoms': '2 Kings', 'Canticles': 'Song of Songs'}
NAMES = sorted([*BIBLE.keys(), *ALIASES.keys()], key=len, reverse=True)
REF = re.compile(r'\b(' + '|'.join(re.escape(n) for n in NAMES) + r')\s+(\d+(?::\d+(?:[–-]\d+)?)?(?:\s*[,;]\s*\d+(?::\d+(?:[–-]\d+)?)?)*)')


def verses_in(book, ch):
    paras = BIBLE[book].get(str(ch))
    if paras is None:
        return None
    out = set()
    for _kind, segs in paras:
        for n, _t in segs:
            m = re.match(r'\d+', str(n))
            if m:
                out.add(int(m.group()))
    return out


ONE_CHAPTER = {b for b, chs in BIBLE.items() if len(chs) == 1}


def check(book, spec):
    """Problems with one reference ('John 14:16–17; 15:26'), as a list of strings. In a book of one chapter,
    'Philemon 16' means verse 16. A range is checked at both ends only, since translations leave out a few verses
    (the WEB has no Acts 8:37)."""
    if book in ONE_CHAPTER and ':' not in spec:
        spec = '1:' + spec
    problems, chapter = [], None
    for part in re.split(r'\s*[,;]\s*', spec):
        if ':' in part:
            ch, vv = part.split(':')
            chapter = int(ch)
        elif chapter is not None and re.fullmatch(r'\d+([–-]\d+)?', part):
            vv = part                      # more verses of the same chapter: "John 3:16, 18"
        else:
            chapter, vv = int(part), None
        have = verses_in(book, chapter)
        if have is None:
            problems.append(f'{book} has no chapter {chapter}')
            continue
        if vv:
            a, _, b = vv.replace('–', '-').partition('-')
            for v in {int(a), int(b or a)}:
                if v not in have:
                    problems.append(f'{book} {chapter} has no verse {v}')
    return problems


def texts():
    """(where, text) for every piece of content that can hold a reference."""
    for s in CONTENT['saints']:
        for k in ('life', 'how', 'known'):
            yield f"saint {s['id']} ({k})", s[k]
    for p in CONTENT['prayers']:
        yield f"prayer {p['id']}", json.dumps(p['scripture'], ensure_ascii=False) + ' ' + p['origin'] + ' ' + p['how']
    for s in CONTENT['stories']:
        yield f"story {s['id']}", f"{s['story']} {s['scripture']} {s['history']}"
    for p in CONTENT.get('proofs', []):
        yield f"proof {p['id']}", p['summary'] + ' ' + ' '.join(f'{b} {c}' for b, c in p['read'])
    for lesson in CONTENT['lessons']:
        yield f"lesson week {lesson['week']}", lesson['ref'] or ''
    for f in CONTENT['feasts']:
        yield f"feast {f['name']}", f"{f['text']} {f['refs']}"


def main():
    checked, bad = 0, []
    for where, text in texts():
        for m in REF.finditer(text or ''):
            book = ALIASES.get(m.group(1), m.group(1))
            checked += 1
            for p in check(book, m.group(2)):
                bad.append(f'{where}: "{m.group(0)}" — {p}')
    for line in bad:
        print(line)
    print(f'Checked {checked} Scripture references: {len(bad)} problem{"" if len(bad) == 1 else "s"}.')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
