# 📜 AbrahamsTree

A React Bible study guide in deep red and gold, matching the Study Bible covers: daily reading plans, the whole Bible to read, prayers and prayer times, a world map of where the events of the Bible happened, a timeline of when the people of the Bible lived, Christian stories and traditions, the lives of the saints, and the Church calendar.

**Live app:** [theoyanvno.github.io/abrams-tree](https://theoyanvno.github.io/abrams-tree/)

**Status:** finished. Reading plans, the Bible reader, translations side by side, prayers, the map with its historical context, the timeline from Adam to St. Paul, the Church calendar, the prayer library, Christian literature, the saints and the five-volume Study Bible all work.

## What it does

- **🏠 Home:** an icon of Christ over Abraham's oak and "Rooted in Scripture. Growing in Faith.", then *Your Daily Walk with God*: the verse of the day (word for word from the World English Bible), the saint of the day with their icon, and the prayer of the day. Below: the next Great Feast, where you left off in the Bible and in your plan, a picture tile for every part of the app, the saint of this week, and three stories from Christian literature.
- **Layout:** on a computer, a deep red sidebar lists every section in three groups (Daily Faith, Explore, Personal); on a phone it slides out from the menu button, with a bar along the bottom for Home, Bible, Study, Calendar and Profile. Pages are cream, like an illuminated book, with the section and page name at the top.
- **📖 Bible:** read any chapter of the Orthodox Bible in any of the six public-domain translations, with previous and next buttons. Tap a verse to highlight it; the app remembers where you stopped.
- **📅 Study:** pick a reading plan (the whole Bible in a year, the New Testament in 90 days, the Gospels in 40 days, Psalms in a month or Proverbs a chapter a day) and a start date. Each day shows its chapters with links to read them in [SuperBook](https://theoyanvno.github.io/SuperBook/), a daily streak that waits for you in the morning, a progress bar of ten crosses that fill with gold as you read, notes and prayers for each day, and a catch-up list for missed days. A reset button asks before it clears anything.
- **Studying the prayers:** the Study tab's second side. It shows the next prayer to learn with its words and a link to its study notes. Mark each of the 53 prayers studied, and learned by heart once you can say it without the book; the crosses fill with gold as you go, and every category shows how far you are.
- **Compare translations:** read the day's chapters in two public-domain translations side by side (World English Bible, King James, American Standard, Douay-Rheims, Young's Literal, Bible in Basic English), lined up verse by verse. Tap a verse to highlight it.
- **🙏 Pray:** the Orthodox hours of prayer through the day (morning, the Third, Sixth and Ninth Hours, evening and before sleep), each with a verse and the traditional prayers.
- **Prayer library:** 53 Orthodox prayers in 16 categories (Daily Prayers, Health & Healing, Financial Hardship, Work & Education, Marriage & Family, Mental & Emotional, Protection, Scriptural Prayers, Repentance, Grief & Loss, Saints & Intercession, Liturgical Seasons, Travel & Safety, Thanksgiving, Spiritual Growth, Evening & Sleep), with a search. Each prayer has study notes: how it came about, where it draws from Scripture, the saint most known for it, and how to pray it. Links go to the OCA, GOARCH and *Orthodox Daily Prayers* for more.
- **🔎 Search:** ask a question or search a word, a verse or a saint across the whole Bible (all 36,449 verses of the World English Bible) and the app's prayers, saints, literature, lessons and feasts. Results are ranked by how well they match, and a question also looks for words that mean much the same, so "How do I overcome fear?" finds verses with *afraid*, *courage* and *dismayed* too. The index is built ahead of time by a Python tool and loads the first time you search.
- **🧭 Biblical Atlas & Timeline:** the map and the timeline together, like an old historical atlas. Pick one of the 13 periods, from Mesopotamia before Abraham to the early Church: the map fits to its places and draws its journey as a dotted route in story order, and its events run along a timeline underneath, each with a Doré engraving. Choose an event and its place lights up with a gold star, while the panel on the right tells when and where it happened, who God's people were then, the times (who ruled, the culture) and the other events at that place, with a button to read the chapter. Tabs open the full interactive map, the timeline of lives, every major event by period, and an index of places. The map and the timeline still work on their own.
- **🗺️ Map:** 211 events at 88 places, from Noah's ark to the letter to Laodicea. Drag to pan, scroll or use + and − to zoom, filter by era or book, and press **Play in order** to fly through them one by one while a trail of footprints walks from each place to the next. The map is drawn like an old atlas: ink coastlines on parchment, wavy sea lines and a compass rose. Click a place to see what happened there, with links to each chapter. It also works from the keyboard (arrow keys and + / −).
- **🏛️ Historical context:** under the map, a card for each of 13 periods, from Mesopotamia before Abraham to the early Church under Rome. Each one says which kingdom or empire held the region, who was in charge, the main culture, the religion of the region, and how the Hebrews, the Jews and later the Christians were seen by the people around them, with the Scriptures that show it. It follows along while the journey plays, and you can pick any period the chosen era passes through.
- **⏳ Timeline:** when each person lived, drawn as bars across the years.
  - **Adam to St. Paul:** the whole story on one line, from Adam to the apostles Peter, Paul and John. The Genesis years are joined to the later dates at Abraham, so every date on it is approximate.
  - **Adam to Joseph:** years counted from creation, added up from the ages Genesis 5 and 11 give for each father and son. It shows the Flood in year 1,656, Methuselah dying that same year, and Shem still alive when Isaac was born.
  - **Abraham to the apostles:** years BC and AD, worked back from 1 Kings 6:1 (the temple begun 480 years after the Exodus) and Exodus 12:40. Approximate dates are marked c.
  - **God's time:** "one day is with the Lord as a thousand years" (2 Peter 3:8), so a band along the top marks every thousand years as one of God's days. Each person's life is also shown in God's time: Methuselah's 969 years are 23 hours 15 minutes of one day.
  - **Alive together:** tap a name to see who was alive at the same time, and read their chapter.
  - **A day with the Lord:** the week of creation as God's days (six days of making are 6,000 of our years, and with the seventh day of rest, 7,000 years), and the verses where God speaks of time, read with the thousand-year day.
- **📚 Christian Literature:** 53 stories and books handed down about God, Christ and the Holy Spirit beyond the Bible: Holy Tradition (the Hospitality of Abraham, Christ's descent into Hades, St. Helen and the Cross), early Christian writings (Quo Vadis, the death of Isaiah), 21 ancient books outside the Bible (the Book of Enoch, the Book of Giants, Jubilees, the Life of Adam and Eve, 4 Ezra, the Prayer of Manasseh, Psalm 151, the Protoevangelium of James, the Gospel of Nicodemus, the Apocalypse of Peter, the Acts of Paul and Thecla, the Didache, the Shepherd of Hermas and more, each saying which churches, if any, count it as Scripture), legends of the saints (St. George and the dragon, St. Christopher) and folk customs (red Pascha eggs, St. Basil's bread). Each one is marked by kind and says where it was first written down, which Scripture it touches, and honestly whether it is history. The page is laid out like a library: tabs for each kind of story, a featured work, the stories as a grid or a list, browsing by theme, and a count of the stories you have read.
- **🔍 Proof: Archaeology and the Bible:** 361 discoveries and records that confirm the Bible's people, places and events, about 60 in each of six groups, with a search box: people (kings, prophets and officials, from Ahab on the Kurkh Monolith and Balaam at Deir Alla to the seals of Jeremiah's opponents, Sanballat and Geshem; the "House of David" stone, the Moabite Stone, King Jehu on the Black Obelisk, Hezekiah's seal, Belshazzar, the Cyrus Cylinder), events (the Merneptah Stele, Sennacherib's siege, the Lachish Letters, the Babylonian Chronicle), places (the Hittites, Hezekiah's Tunnel, the Pools of Siloam and Bethesda, first-century Nazareth), the Gospels and Acts (Herod's tomb, the Temple warning stone, the Galilee boat, the tomb in the Holy Sepulchre, the Pilate Stone, Caiaphas' tomb box, a crucified man's heel, Peter's house, Gallio at Delphi, Luke's politarchs) ancient writers outside the Bible (Josephus on Herod, Pilate, Caiaphas, Agrippa and Felix; Tacitus, Suetonius, Pliny, Philo, Herodotus, Berossus; the earliest Church writers from Clement of Rome to Irenaeus), and the text itself (the Ketef Hinnom silver scrolls, the Dead Sea Scrolls, the Rylands papyrus of John, Codex Sinaiticus, and many more ancient copies, from the Dead Sea Scrolls to the Old Syriac, Gothic, Ethiopian, Georgian and Slavonic Gospels). Each one says what was found, when, by whom and for which university, museum or expedition, where it is now, what it confirms, where the research was published, and any doubts scholars still have, with buttons to read the chapters. The page ends by saying plainly what archaeology can and cannot prove.
- **😇 The Saints:** a cream page like an illuminated book, with stained-glass windows over the title. 361 saints, from the prophets and apostles, the martyrs and the Fathers of the Church to the saints of Russia, Georgia, the Balkans, the British Isles, modern Greece and America, so nearly every week of the year has a saint's day. Each is on a card with an icon-style portrait drawn for the app (a bishop's omophorion, a monk's hood, St. Spyridon's shepherd's hat), the look chosen from the kind of saint. Search them, sort them by feast day, by kind of saint (apostles, prophets, martyrs, hierarchs, monastics and more) or A to Z, and see the three whose feasts come next. Each saint's page has their life, their feast and next feast date, and how the Church came to call them a saint, plus how saints are recognized in the Orthodox Church: martyrs, confessors, and glorification today.
- **🗓️ Calendar:** a real month calendar you can page through. Each day shows its feasts and the saints remembered, and is shaded for the fasting seasons, the Wednesday and Friday fasts and the weeks with no fasting (Pascha and the feasts and fasts that move with it are worked out for each year). Tap a day to read about it. Beside it: the next Great Feast and how many days away it is, the important upcoming holidays (the feasts and saints' days of the next two weeks), and the fasting seasons.
- **📕 Study Bible page:** the five volumes of the printed Study Bible, the books each one covers, and a button for every week; if you follow the whole-Bible plan, this week is marked.
- **👤 Profile:** your plan, streak and progress, how many verses you have highlighted, days with notes and prayers studied, and a button to clear it all from the device.
- **📕 Study Bible:** the *AbrahamsTree Study Bible* prints the whole Bible (the World English Bible, with every book of the Orthodox Old Testament) in four 6 × 9 volumes of 13 weeks each, with a fifth volume of prayers, ready for Amazon KDP.
  - **Each week opens with two pages:** the week number, the lesson of the week, a saint's words and a short life of the saint, a "Did you know?" with an engraving by Gustave Doré, and the lesson plan with a checkbox for each day; then an introduction to any book that starts that week, a prayer to learn by heart over four weeks, and a map of that week's places, with open circles for every place the reading has already been.
  - **The end of every book:** a short summary and a timeline of the Bible's history with that book in black and the books read so far in grey.
  - **Room to write:** three lines for notes at the foot of every page of Scripture, and a page at the end of every week with three talking points to think about and discuss, and room for notes.
  - **The books outside the Protestant Bible:** in the weeks that read them, the "Did you know?" explains when and why they were set aside, and why the Orthodox Church keeps them.
  - **Doré's engravings in the text:** 207 of Gustave Doré's Bible engravings sit beside the verses they show, and the app shows each week's pictures too.
  - **Then the Bible text itself,** day by day, in two columns.
  - **Each volume ends with:** the hours of prayer, a prayer list, that part's timeline and maps, and journal pages.
  - **Volume 5, the prayer book:** every prayer of the library on its own page with its study notes, in 16 parts, plus how to pray, a simple morning and evening rule, pages for the living and the departed, a prayer list, indexes of prayers and of Scripture, and journal pages.
  - **Page links:** the app tells you which volume and page goes with each week, hour, prayer, chart and map. (The printed books carry no QR codes for now; `PRINT_QR` in the build tools turns them back on.)
- Everything is saved in your browser, and it works on phones.

## Run it

```bash
npm install
npm start       # builds and serves it at http://localhost:8000
npm test        # plans, progress, prayers, translations, the map, the historical periods, the timeline, the calendar and the SuperBook sync
npm run build   # builds the site into docs/ for GitHub Pages
npm run book    # builds the four Study Bible volumes into book/ and their page numbers into src/data/bookPages.json
npm run prayerbook # builds Volume 5, the prayer book, into book/ and adds its page numbers to src/data/bookPages.json
npm run cover   # builds each volume's KDP paperback cover (back, spine and front) into book/
npm run search-index # rebuilds the search index (public/search/index.json) with Python
npm run check-refs   # checks every Scripture reference in the content against the World English Bible
```

It works the same on Windows, macOS and Linux (in the VS Code terminal on Windows). The two Python commands need [Python 3](https://www.python.org/downloads/) and nothing else; they find `python3`, `python` or `py` on their own. The translations come from [bible-api.com](https://bible-api.com/), the same free service SuperBook reads, so comparing translations needs an internet connection.

## How it's built

| File | What it does |
|---|---|
| `src/lib/books.js` | The Orthodox canon, kept identical to SuperBook's by a test |
| `src/lib/plans.js`, `src/lib/progress.js` | Reading plans split evenly by day, streaks, completion and catch-up |
| `src/lib/translations.js` | Chapters from bible-api.com, cached, with clear errors, lined up verse by verse; highlights |
| `src/lib/prayers.js` | The hours of prayer, the prayer list, the next reminder, and the `.ics` calendar file |
| `src/data/library.js`, `src/Library.jsx` | The prayer library: 16 categories, 53 prayers with their study notes, search, and its page on the Pray tab |
| `src/data/proof.js`, `src/Proof.jsx` | Proof: the archaeological discoveries and manuscripts, who found them, where they are and the research |
| `src/data/literature.js`, `src/Stories.jsx` | Christian literature: the stories, their kind (tradition, early writing, ancient book, legend, folklore), sources and Scripture |
| `src/data/saints.js`, `src/data/saintsMore.js`, `src/Saints.jsx` | The 361 saints: lives, feasts, how each was glorified, and how saints are recognized |
| `src/lib/saints.js`, `src/SaintIcon.jsx` | Each saint's feast dates in any year (with the ones that move with Pascha), sorting by feast, kind and name, and the icon-style portraits |
| `src/lib/calendar.js`, `src/Calendar.jsx` | Pascha, the feasts of the year, the month grid, and which days are fasts |
| `tools/build_search_index.py`, `src/lib/search.js`, `src/Search.jsx` | The search index (built in Python from the WEB and the app's content), BM25 ranking with words that mean much the same, and the Search page |
| `tools/check_references.py`, `tools/export_content.mjs`, `tools/py.mjs` | Checks every Scripture reference against the WEB; exports the content for the Python tools; runs Python on Windows, macOS or Linux |
| `src/data/verses.js` | The verses of the day, checked word for word against the World English Bible by a test |
| `src/lib/prayerStudy.js`, `src/PrayerStudy.jsx`, `src/CrossProgress.jsx` | Studying the prayers, and the progress bar of crosses that fill with gold |
| `src/lib/atlas.js`, `src/Atlas.jsx` | The Biblical Atlas & Timeline: events by period, each event's engraving, related events, journeys and the places index |
| `src/lib/map.js`, `src/data/places.js` | Places and events, filtering, and the pan and zoom maths |
| `src/data/history.js` | The 13 historical periods and which period each map event belongs to |
| `src/lib/timeline.js`, `src/data/people.js` | Lives added up from Genesis, BC and AD dates, who was alive together, and God's time (a thousand years to a day) |
| `src/lib/book.js`, `src/data/study.js` | The weeks of the plan, the app link and the volume and page for each, and the study notes (introductions, quotes, prayers to learn, facts) |
| `tools/parse_web.py`, `tools/build_book.mjs`, `tools/build_prayerbook.mjs`, `tools/build_cover.mjs` | The World English Bible put into the Orthodox order, the four Bible volumes, the prayer book, and their covers |
| `tools/make_dore.py`, `src/lib/dore.js` | The Doré engravings: which verse each one belongs to, print copies for the book and small copies for the app |
| `src/data/basemap.json` | Land, lakes and rivers from [Natural Earth](https://www.naturalearthdata.com/) (public domain), made by `tools/build_basemap.py` |

The logic is plain functions tested with `node --test`; the React components only draw it and save it.

## Built with

React, JavaScript, SVG, the Notifications API, iCalendar files, bible-api.com, Natural Earth, esbuild, GitHub Pages

## Credits

Built with help from AI coding tools; every feature is reviewed and tested before it ships. Prayers are the traditional prayers of the Church in our own English wording, verses are from the World English Bible (public domain), and prayers marked "Written for AbrahamsTree" are new. Illustrations are engravings by Gustave Doré from *La Grande Bible de Tours* (1866, public domain); scans compiled by Felix Just, S.J., derived from AionianBible.org by Nainoia Inc. Saint portraits are etchings by Jacques Callot (1592–1635), mostly from *Les Images de tous les saints et saintes de l'année* (1636), from the Metropolitan Museum of Art's open-access collection (CC0) via Wikimedia Commons; and others are classic icons, frescoes, manuscript pictures and old paintings (from Byzantine frescoes and the Menologion of Basil II to Russian icons, Tissot and Michelangelo), all public domain or CC0, from Wikimedia Commons; the source page of each is listed in `src/data/saintArtCredits.json`.

## License

MIT. See [LICENSE](LICENSE).
