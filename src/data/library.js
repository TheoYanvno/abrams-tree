// The AbrahamsTree prayer library: prayers of the Orthodox Church for every need, sorted into sixteen
// categories, each with study notes. The notes say how the prayer came about, where it draws from Scripture,
// the saint most known for it, and how to pray it. The app's Prayer Library and Volume 5 of the Study Bible
// (the prayer book) are both built from this file.
//
// Every text is free to print:
//   scripture:   the World English Bible (public domain), word for word; the tests check it against the WEB.
//   traditional: the ancient prayers of the Church, in AbrahamsTree's own English wording (not copied from any
//                modern translation).
//   written:     new prayers written for AbrahamsTree, built from the Scripture listed with them.
// Where no single saint is tied to a prayer, the note says so plainly instead of inventing one.

export const CATEGORIES = [
  { id: 'daily', name: 'Daily Prayers', icon: '🌅', blurb: 'The prayers Orthodox Christians say every day: on rising, before and after meals, and through the day.' },
  { id: 'healing', name: 'Health & Healing', icon: '🩹', blurb: 'For the sick, for doctors and nurses, and for healing of body and soul.' },
  { id: 'money', name: 'Financial Hardship', icon: '💵', blurb: 'For daily bread, for honest work and for trust in God when money is short.' },
  { id: 'work', name: 'Work & Education', icon: '💼', blurb: 'Before work and study, and for the blessing of what our hands do.' },
  { id: 'family', name: 'Marriage & Family', icon: '💍', blurb: 'For husbands and wives, for children, and for the home.' },
  { id: 'mind', name: 'Mental & Emotional', icon: '🧠', blurb: 'For peace of mind, for anxiety and sadness, and for a quiet heart.' },
  { id: 'protection', name: 'Protection', icon: '🛡️', blurb: 'For God\'s keeping against danger, fear and every evil.' },
  { id: 'scripture', name: 'Scriptural Prayers', icon: '📖', blurb: 'Prayers taken straight from the Bible, prayed by the Church for thousands of years.' },
  { id: 'repent', name: 'Repentance', icon: '🙏', blurb: 'For turning back to God, before confession and in the fasts.' },
  { id: 'grief', name: 'Grief & Loss', icon: '🕯️', blurb: 'For the departed and for those who mourn them.' },
  { id: 'saints', name: 'Saints & Intercession', icon: '☦️', blurb: 'Asking the Theotokos and the saints to pray for us.' },
  { id: 'seasons', name: 'Liturgical Seasons', icon: '📅', blurb: 'Prayers and hymns of the Church year: Nativity, Lent, Holy Week and Pascha.' },
  { id: 'travel', name: 'Travel & Safety', icon: '🧭', blurb: 'Before a journey, and for travelers on the road, at sea and in the air.' },
  { id: 'thanks', name: 'Thanksgiving', icon: '🌾', blurb: 'Giving thanks to God for all things.' },
  { id: 'growth', name: 'Spiritual Growth', icon: '🌱', blurb: 'For faith, understanding of Scripture, and growing closer to Christ.' },
  { id: 'evening', name: 'Evening & Sleep', icon: '🌙', blurb: 'At the end of the day and before sleep.' },
];

export const SOURCES = [
  { name: 'OCA: Common Prayers', url: 'https://www.oca.org/orthodoxy/prayers', note: 'The Orthodox Church in America\'s daily, occasional and liturgical prayers.' },
  { name: 'GOARCH: Personal and Devotional Prayers', url: 'https://www.goarch.org', note: 'The Greek Orthodox Archdiocese of America; its prayers are under Our Faith.' },
  { name: 'Orthodox Daily Prayers (St. Tikhon\'s, 1982)', url: 'https://www.gutenberg.org/ebooks/34981', note: 'A complete Orthodox prayer book, free on Project Gutenberg.' },
];

/** Plain guidance on how Orthodox Christians pray, shown at the top of the library and in the book. */
export const HOW_TO_PRAY = [
  ['A place to pray', 'Most Orthodox homes have an icon corner, often on an east wall, with an icon of Christ, one of the Theotokos, and a lamp or candle. Stand before it if you can. If not, any quiet place will do: Christ said to go into your room and shut the door (Matthew 6:6).'],
  ['Standing and the sign of the Cross', 'Orthodox Christians usually stand to pray. Make the sign of the Cross with the thumb and first two fingers of the right hand joined (for the Holy Trinity) and the other two fingers folded to the palm (for Christ\'s two natures): touch the forehead, the chest, the right shoulder, then the left. Bow from the waist when you cross yourself.'],
  ['A rule of prayer', 'A rule is the set of prayers you say each morning and evening. Begin small, with a rule you can keep every day, and grow it slowly. Ask your priest to help you set it. It is better to say a few prayers with attention than many in a rush.'],
  ['Attention', 'Read slowly, aloud or under your breath. When your mind wanders, gently bring it back to the words, and if a phrase moves you, stay with it. St. Theophan the Recluse taught that the words of the prayers are there to teach the heart how to speak to God.'],
  ['Praying for others', 'Keep a list of the living and the departed and name them before God each day. Orthodox Christians pray for the departed as well as the living, because God "is not the God of the dead, but of the living, for all are alive to him" (Luke 20:38).'],
  ['When you can\'t find words', 'Use the Jesus Prayer, "Lord Jesus Christ, Son of God, have mercy on me, a sinner," or a psalm. The Psalms have taught God\'s people to pray in every joy and trouble for three thousand years.'],
];

const T = 'traditional', S = 'scripture', W = 'written';

export const LIBRARY = [
  // ---- Daily ---------------------------------------------------------------------------------
  {
    id: 'heavenly-king', title: 'O Heavenly King', cats: ['daily', 'seasons'], kind: T,
    text: 'O Heavenly King, Comforter, the Spirit of Truth, who art everywhere present and fillest all things, Treasury of blessings and Giver of life: come and abide in us, cleanse us from every stain, and save our souls, O Good One.',
    origin: 'This prayer to the Holy Spirit is a hymn from Vespers of Pentecost. Because nothing good can begin without the Spirit, the Church came to open almost every service, and every rule of private prayer, with it. Its author is not known. From Pascha until Pentecost it is not said: in its place Orthodox Christians sing "Christ is risen" until the Ascension, and then begin again with "O Heavenly King" on the feast of Pentecost.',
    scripture: [
      ['John 14:16–17; 15:26', 'Christ calls the Spirit "another Counselor" (Comforter) and "the Spirit of truth".'],
      ['Psalm 139:7', '"Where could I go from your Spirit?" The Spirit is everywhere present.'],
      ['Jeremiah 23:24', '"Don\'t I fill heaven and earth?" says the Lord.'],
      ['Romans 8:26', 'The Spirit helps our weakness when we don\'t know how to pray.'],
    ],
    saint: 'No one saint is known for it; it belongs to the feast of Pentecost and to the whole Church. St. Seraphim of Sarov taught that the goal of the Christian life is the acquiring of the Holy Spirit, which is what this prayer asks for.',
    how: 'Say it first, before any other prayer, standing and making the sign of the Cross. Pray it slowly, as a real invitation: you are asking the Spirit to come and pray in you. Many say it before reading Scripture or beginning work as well.',
  },
  {
    id: 'trisagion', title: 'The Trisagion', cats: ['daily'], kind: T,
    text: 'Holy God, Holy Mighty, Holy Immortal, have mercy on us. (Three times)\nGlory to the Father, and to the Son, and to the Holy Spirit, now and ever and unto ages of ages. Amen.\nAll-holy Trinity, have mercy on us. Lord, cleanse us from our sins. Master, pardon our transgressions. Holy One, visit and heal our infirmities, for thy name\'s sake.\nLord, have mercy. (Three times)',
    origin: 'Trisagion means "thrice holy". Tradition, written down by St. John of Damascus, says that during an earthquake in Constantinople in the time of Patriarch Proclus (434–446), a boy was caught up into the air and heard the angels singing "Holy God, Holy Mighty, Holy Immortal". The people sang it, adding "have mercy on us", and the shaking stopped. The bishops of the Council of Chalcedon (451) sang it too. It is said in nearly every Orthodox service and at the start of the daily prayers.',
    scripture: [
      ['Isaiah 6:3', 'The seraphim cry, "Holy, holy, holy, is Yahweh of Armies!"'],
      ['Revelation 4:8', 'The living creatures around the throne never stop saying "Holy, holy, holy".'],
      ['Psalm 42:2', '"My soul thirsts for God, for the living God": God is the Mighty and the Immortal.'],
      ['Luke 18:13', '"Have mercy" is the cry of the tax collector whom Christ praised.'],
    ],
    saint: 'St. Proclus, Patriarch of Constantinople, in whose time the hymn was given.',
    how: 'Say the first line three times, making the sign of the Cross and bowing each time. Then say the rest slowly. "Lord, have mercy" three times closes it. It is followed by the Lord\'s Prayer.',
  },
  {
    id: 'lords-prayer', title: "The Lord's Prayer", cats: ['daily', 'scripture'], kind: S, ref: 'Matthew 6:9–13', web: ['Matthew', 6, 9, 13],
    text: 'Our Father in heaven, may your name be kept holy. Let your Kingdom come. Let your will be done, as in heaven, so on earth. Give us today our daily bread. Forgive us our debts, as we also forgive our debtors. Bring us not into temptation, but deliver us from the evil one. For yours is the Kingdom, the power, and the glory forever. Amen.',
    origin: 'Christ gave this prayer to His disciples in the Sermon on the Mount, and again when they asked Him, "Lord, teach us to pray" (Luke 11:1–4). The Didache, written about the year 100, already tells Christians to say it three times a day. It is prayed at every Divine Liturgy just before Holy Communion; there the priest says the closing words, "For thine is the kingdom".',
    scripture: [
      ['Matthew 6:9–13; Luke 11:2–4', 'The two places Christ teaches it.'],
      ['Romans 8:15; Galatians 4:6', 'In the Spirit we cry "Abba, Father": the Lord lets us call His Father ours.'],
      ['John 6:32–35', '"Daily bread" points to Christ, the Bread of Life, as well as our food.'],
      ['Matthew 6:14–15', 'Forgive others, and your Father will forgive you.'],
    ],
    saint: 'Christ Himself taught it. Among the Fathers, St. Cyprian of Carthage (On the Lord\'s Prayer, about 252) and St. Gregory of Nyssa (five sermons on it) wrote the best-known explanations.',
    how: 'Pray it after the Trisagion, and at meals and the hours. Pause on "as we also forgive": if you are angry with someone, name them and forgive them before you go on.',
  },
  {
    id: 'creed', title: 'The Symbol of Faith (the Nicene Creed)', cats: ['daily', 'growth'], kind: T,
    text: 'I believe in one God, the Father Almighty, Maker of heaven and earth, and of all things visible and invisible.\nAnd in one Lord Jesus Christ, the Son of God, the Only-begotten, begotten of the Father before all ages; Light of Light, true God of true God, begotten, not made, of one essence with the Father, through whom all things were made; who for us men and for our salvation came down from heaven, and was incarnate of the Holy Spirit and the Virgin Mary, and became man. He was crucified for us under Pontius Pilate, and suffered, and was buried. And He rose on the third day according to the Scriptures, and ascended into heaven, and sits at the right hand of the Father; and He will come again with glory to judge the living and the dead, and His Kingdom will have no end.\nAnd in the Holy Spirit, the Lord, the Giver of life, who proceeds from the Father, who with the Father and the Son is worshiped and glorified, who spoke by the prophets.\nIn one Holy, Catholic and Apostolic Church.\nI confess one baptism for the remission of sins.\nI look for the resurrection of the dead, and the life of the age to come. Amen.',
    origin: 'The Creed was written by the bishops of the whole Church at the First Ecumenical Council in Nicaea (325), against Arius, who taught that the Son was a creature; the Second Council in Constantinople (381) finished it with the words about the Holy Spirit. It is said at every baptism and at every Divine Liturgy, and the Orthodox Church keeps it exactly as the councils wrote it.',
    scripture: [
      ['John 1:1–3, 14', 'The Word was God, all things were made through Him, and He became flesh.'],
      ['1 Corinthians 15:3–4', 'Christ died, was buried and rose on the third day "according to the Scriptures".'],
      ['John 15:26', 'The Spirit "proceeds from the Father".'],
      ['Ephesians 4:4–6', 'One body, one Spirit, one Lord, one faith, one baptism.'],
    ],
    saint: 'St. Athanasius the Great, who as a young deacon stood for the faith of Nicaea and defended it all his life; and St. Gregory the Theologian, who presided for a time over the Council of 381.',
    how: 'Say it every morning, standing, with the sign of the Cross at "I believe" and at the end. Say it as your own confession, not a list: each line is a truth to stand on.',
  },
  {
    id: 'optina', title: 'Morning Prayer of the Optina Elders', cats: ['daily', 'mind'], kind: T,
    text: 'Lord, let me meet everything this day brings with peace of soul. Let me give myself wholly to your holy will. In every hour of this day, teach me and hold me up in all things. Whatever news reaches me today, teach me to receive it calmly, firmly believing that all is under your holy will. Guide my thoughts and feelings in all I say and do. When something unexpected happens, do not let me forget that it is allowed by you. Teach me to deal rightly and wisely with everyone at home and around me, without troubling or grieving anyone. Lord, give me strength to bear the tiredness of this day and all that it holds. Lead my will, and teach me to pray, to believe, to hope, to be patient, to forgive and to love. Amen.',
    origin: 'This prayer comes from the elders of Optina Monastery in Russia, monks of the 1800s and early 1900s to whom thousands of people came for counsel, among them Dostoevsky and Gogol. It spread from Optina through Russian prayer books, and is now said by Orthodox Christians everywhere. Its exact author is not known.',
    scripture: [
      ['Matthew 6:10, 34', '"Your will be done", and do not be anxious about tomorrow.'],
      ['Romans 8:28', 'All things work together for good for those who love God.'],
      ['Proverbs 16:9', 'A man plans his way, but the Lord directs his steps.'],
      ['Colossians 3:12–13', 'Patience, kindness and forgiving one another.'],
    ],
    saint: 'The Optina Elders as a whole, above all St. Ambrose of Optina (1812–1891), the best known of them.',
    how: 'Pray it at the end of your morning prayers, or on the way to work. Read it slowly, thinking of the people and tasks you will meet today. Come back to it at noon if the day goes badly.',
  },
  {
    id: 'before-meals', title: 'Prayer Before Meals', cats: ['daily', 'thanks'], kind: T,
    text: 'Our Father in heaven... (the Lord\'s Prayer)\nThe eyes of all wait for you, O Lord, and you give them their food in due season. You open your hand and satisfy the desire of every living thing.\nO Christ our God, bless the food and drink of your servants, for you are holy, always, now and ever, and unto ages of ages. Amen.',
    origin: 'Orthodox Christians have always blessed their food. Monasteries begin every meal with the Lord\'s Prayer and Psalm 145:15–16, and the eldest present (or the priest, if one is there) blesses the table. Families say the same prayers at home.',
    scripture: [
      ['Psalm 145:15–16', 'The verses of the prayer: God feeds every living thing.'],
      ['Mark 6:41; Luke 24:30', 'Christ blessed bread before He broke it.'],
      ['1 Timothy 4:4–5', 'Every creature of God is good, made holy by the word of God and prayer.'],
      ['Deuteronomy 8:3', 'Man does not live by bread alone.'],
    ],
    saint: 'No one saint is tied to it. In monasteries the lives of the saints are read aloud while the monks eat.',
    how: 'Stand around the table and face the icons. One person may lead; at the end, make the sign of the Cross over the food. On fast days, give thanks just as gladly for simple food.',
  },
  {
    id: 'after-meals', title: 'Prayer After Meals', cats: ['thanks', 'daily'], kind: T,
    text: 'We thank you, O Christ our God, that you have filled us with your earthly gifts; do not deprive us of your heavenly Kingdom. As you came among your disciples, O Savior, and gave them peace, come to us and save us. Amen.',
    origin: 'The thanksgiving after meals is as old as the blessing before. This short form is said in Orthodox homes and monasteries; it moves from earthly food to the heavenly Kingdom, and recalls the risen Christ coming among His disciples and saying "Peace be to you".',
    scripture: [
      ['Deuteronomy 8:10', '"You shall eat and be full, and you shall bless Yahweh your God."'],
      ['John 20:19', 'The risen Christ stands among the disciples and gives them peace.'],
      ['Matthew 6:33', 'Seek first God\'s Kingdom.'],
    ],
    saint: 'No one saint is tied to it.',
    how: 'Stand together after the meal and say it before anyone leaves the table, with the sign of the Cross. Children can learn it quickly and lead it.',
  },

  // ---- Health & Healing --------------------------------------------------------------------
  {
    id: 'for-the-sick', title: 'Prayer for the Sick', cats: ['healing'], kind: T,
    text: 'O Holy Father, Physician of souls and bodies, who sent your only-begotten Son, our Lord Jesus Christ, to heal every sickness and to deliver from death: heal also your servant (name) from the weakness of body and soul that holds him (her), and give him (her) life by the grace of your Christ, through the prayers of our most holy Lady, the Theotokos and ever-virgin Mary, of the holy unmercenary physicians Cosmas and Damian and the great martyr and healer Panteleimon, and of all your saints. For you are the fountain of healing, O our God, and to you we give glory, with your only-begotten Son and your Spirit, now and ever, and unto ages of ages. Amen.',
    origin: 'This is the prayer the priest says over the sick at each of the seven anointings in the Mystery of Holy Unction, served for anyone who is ill and, in many churches, for the whole parish on Holy Wednesday. Orthodox Christians also pray it at home for those who are sick, naming them.',
    scripture: [
      ['James 5:14–15', '"Is any among you sick? Let him call for the elders of the church, and let them pray over him, anointing him with oil."'],
      ['Mark 6:13', 'The apostles anointed many who were sick and healed them.'],
      ['Matthew 4:23', 'Jesus healed every disease and sickness among the people.'],
      ['Exodus 15:26', '"I am Yahweh who heals you."'],
    ],
    saint: 'The prayer names the unmercenary saints, doctors who healed without payment. The best known is St. Panteleimon, below.',
    how: 'Say the sick person\'s name aloud. If you can, light a lamp or candle before the icons as you pray. Ask your priest to visit and anoint the sick, and to commemorate them at the Liturgy.',
  },
  {
    id: 'psalm-103', title: 'Bless the Lord, O My Soul', cats: ['healing', 'thanks'], kind: S, ref: 'Psalm 103:1–5', web: ['Psalms', 103, 1, 5],
    text: 'Praise Yahweh, my soul! All that is within me, praise his holy name! Praise Yahweh, my soul, and don\'t forget all his benefits; who forgives all your sins; who heals all your diseases; who redeems your life from destruction; who crowns you with loving kindness and tender mercies; who satisfies your desire with good things, so that your youth is renewed like the eagle\'s.',
    origin: 'A psalm of David. The Church sings Psalm 103 as one of the Six Psalms at the start of Matins, and in the Slavic tradition it is the first antiphon of the Divine Liturgy. It links healing with forgiveness: God heals the whole person.',
    scripture: [
      ['Mark 2:5–12', 'Christ forgives the paralyzed man\'s sins and then heals him.'],
      ['Isaiah 40:31', 'Those who wait on the Lord renew their strength like eagles.'],
      ['Psalm 30:2', '"Yahweh my God, I cried to you, and you have healed me."'],
    ],
    saint: 'The Prophet and King David, who wrote it.',
    how: 'Pray it when you are sick, and again when you get well. Count the "benefits" one by one as you say them, and name one God has given you.',
  },
  {
    id: 'panteleimon', title: 'Troparion to St. Panteleimon the Healer', cats: ['healing', 'saints'], kind: T,
    text: 'O holy passion-bearer and healer Panteleimon, entreat the merciful God to grant our souls forgiveness of transgressions.',
    origin: 'This is the short hymn (troparion) sung on St. Panteleimon\'s feast, July 27. Panteleimon was a young physician in Nicomedia, raised by a Christian mother. He was baptized after a child bitten by a snake was healed when he called on the name of Christ. He gave up his fees and treated the poor for free, and was martyred about 305 under Emperor Maximian. His name means "all-merciful".',
    scripture: [
      ['Matthew 10:8', '"Heal the sick... Freely you received, so freely give."'],
      ['James 5:16', 'The prayer of a righteous person is powerful and effective.'],
      ['Luke 9:1–2', 'Christ gave the apostles power to cure diseases.'],
    ],
    saint: 'St. Panteleimon, great martyr and healer, the saint Orthodox Christians most often call on for the sick.',
    how: 'Pray it before an icon of St. Panteleimon, who is shown as a young man holding a small medicine box and a spoon. Add the name of the sick person, and ask him to pray for doctors and nurses too.',
  },

  // ---- Financial Hardship ------------------------------------------------------------------
  {
    id: 'seek-first', title: 'Seek First the Kingdom', cats: ['money', 'scripture'], kind: S, ref: 'Matthew 6:31–33', web: ['Matthew', 6, 31, 33],
    text: 'Therefore don\'t be anxious, saying, \'What will we eat?\', \'What will we drink?\' or, \'With what will we be clothed?\' For the Gentiles seek after all these things; for your heavenly Father knows that you need all these things. But seek first God\'s Kingdom, and his righteousness; and all these things will be given to you as well.',
    origin: 'Christ\'s words in the Sermon on the Mount, after He points to the birds of the air and the lilies of the field. They are not a prayer in form, but the Church prays with them: they turn worry about money into trust in the Father.',
    scripture: [
      ['Matthew 6:25–30', 'The birds and the lilies, which the Father feeds and clothes.'],
      ['Philippians 4:19', '"My God will supply every need of yours."'],
      ['Psalm 37:25', '"I have not seen the righteous forsaken, nor his children begging for bread."'],
    ],
    saint: 'No one saint is tied to this passage. The saint Orthodox Christians most often ask for help in money troubles is St. Spyridon (next prayer).',
    how: 'Read it slowly when the bills come, then tell God plainly what you need. Do the next honest thing you can, and leave the rest to Him. Give something to someone poorer, even a little: it breaks the hold of fear.',
  },
  {
    id: 'spyridon', title: 'Troparion to St. Spyridon the Wonderworker', cats: ['money', 'saints'], kind: T,
    text: 'You were shown to be a champion of the First Council and a wonderworker, O Spyridon, our God-bearing father. You spoke to the dead woman in the grave, and changed a serpent into gold. While you chanted your holy prayers, angels served with you, O most sacred one. Glory to him who glorified you! Glory to him who crowned you! Glory to him who works healings for all through you!',
    origin: 'St. Spyridon (about 270–348) was a shepherd in Cyprus, married with a daughter, who was made bishop of Trimythous and kept tending his sheep. At the Council of Nicaea, tradition says, he held up a clay tile that flashed fire, ran with water and left clay in his hand, to show how God is one and three. Once a poor farmer begged him for a loan; Spyridon turned a snake into gold for him, and when the man paid his debt, turned it back again. The hymn also recalls how he asked his dead daughter Irene where she had hidden money left in her care, so he could return it. His relics are in Corfu.',
    scripture: [
      ['Psalm 41:1', '"Blessed is he who considers the poor."'],
      ['Matthew 5:42', '"Give to him who asks you, and don\'t turn away him who desires to borrow from you."'],
      ['Exodus 4:2–4', 'Moses\' staff becomes a serpent and turns back again.'],
    ],
    saint: 'St. Spyridon of Trimythous, whose feast is December 12.',
    how: 'Ask St. Spyridon to pray for you in money trouble, debt, or when you need work, and also to make you honest and generous, as he was. Many Orthodox keep his icon in the home.',
  },
  {
    id: 'agur', title: 'Give Me Neither Poverty Nor Riches', cats: ['money', 'scripture'], kind: S, ref: 'Proverbs 30:7–9', web: ['Proverbs', 30, 7, 9],
    text: 'Two things I have asked of you; don\'t deny me before I die: Remove far from me falsehood and lies. Give me neither poverty nor riches. Feed me with the food that is needful for me; lest I be full, deny you, and say, \'Who is Yahweh?\' or lest I be poor, and steal, and so dishonor the name of my God.',
    origin: 'This is the only prayer in the Book of Proverbs, the words of a wise man named Agur. He asks for just enough: too much might make him forget God, too little might tempt him to steal.',
    scripture: [
      ['Matthew 6:11', '"Give us today our daily bread": the same request for just enough.'],
      ['1 Timothy 6:6–8', 'Godliness with contentment is great gain.'],
      ['Philippians 4:11–13', 'Paul learned to be content with much or little.'],
    ],
    saint: 'No saint is tied to this prayer. St. Basil the Great preached on wealth and need during the famine of 368 in Caesarea, and opened his own kitchens to the hungry.',
    how: 'Pray it when you have too little, and also when you have plenty. Ask yourself honestly which danger is yours today.',
  },

  // ---- Work & Education --------------------------------------------------------------------
  {
    id: 'before-work', title: 'Prayer Before Any Work', cats: ['work'], kind: T,
    text: 'O Lord Jesus Christ, only-begotten Son of the eternal Father, you said with your own most pure lips, "Without me you can do nothing." O my Lord, I believe your word with all my heart and soul, and I fall down before your goodness: help me, a sinner, to finish this work that I begin, in you, in the name of the Father, and of the Son, and of the Holy Spirit. Amen.',
    origin: 'This prayer comes from the Russian Orthodox prayer book, where it is said before beginning any task, large or small. It rests the whole of our work on one sentence of Christ\'s.',
    scripture: [
      ['John 15:5', '"Apart from me you can do nothing."'],
      ['Colossians 3:23', '"Whatever you do, work heartily, as for the Lord."'],
      ['Psalm 127:1', '"Unless Yahweh builds the house, they who build it labor in vain."'],
      ['Acts 18:3', 'St. Paul worked with his hands as a tentmaker.'],
    ],
    saint: 'No one saint is tied to it. St. Paul, who earned his own living while he preached (2 Thessalonians 3:8), is a model of honest work.',
    how: 'Say it before you start work, a project, or a hard task, and make the sign of the Cross. At the end, say "Glory to you, O Lord" and thank God for what got done.',
  },
  {
    id: 'before-study', title: 'Prayer Before Study', cats: ['work', 'growth'], kind: T,
    text: 'O most gracious Lord, send down upon us the grace of your Holy Spirit, who gives understanding and strengthens the powers of our souls, so that, paying attention to the teaching given to us, we may grow up to you, our Creator, to your glory, to the comfort of our parents, and for the good of the Church and our country. Amen.',
    origin: 'Russian Orthodox schoolchildren said this prayer together at the start of lessons for generations, and it is still said in Orthodox schools and homes. It asks for understanding as a gift of the Holy Spirit and sets the reason for learning: to grow toward God and serve others.',
    scripture: [
      ['James 1:5', '"If any of you lacks wisdom, let him ask of God."'],
      ['Daniel 1:17', 'God gave Daniel and his friends knowledge and skill in learning.'],
      ['Luke 2:52', 'Jesus grew in wisdom and stature.'],
      ['Proverbs 9:10', 'The fear of the Lord is the beginning of wisdom.'],
    ],
    saint: 'St. Sergius of Radonezh. As a boy named Bartholomew he could not learn to read, until a holy elder he met in a field prayed for him and gave him a piece of blessed bread; then he read the Psalms at once. Students in Russia still ask his prayers. In Greece the Three Holy Hierarchs, Basil, Gregory and John Chrysostom, are the patrons of learning (January 30).',
    how: 'Say it before homework, a class or an exam. After studying, thank God for what you learned, and ask Him to help you remember it.',
  },
  {
    id: 'work-of-our-hands', title: 'Establish the Work of Our Hands', cats: ['work', 'scripture'], kind: S, ref: 'Psalm 90:12–17', web: ['Psalms', 90, 12, 17],
    text: 'So teach us to count our days, that we may gain a heart of wisdom. Relent, Yahweh! How long? Have compassion on your servants! Satisfy us in the morning with your loving kindness, that we may rejoice and be glad all our days. Make us glad for as many days as you have afflicted us, for as many years as we have seen evil. Let your work appear to your servants; your glory to their children. Let the favor of the Lord our God be on us; establish the work of our hands for us; yes, establish the work of our hands.',
    origin: 'Psalm 90 is "a prayer of Moses, the man of God", the only psalm with his name. The Church reads it every day at the First Hour, the short service at the start of the working day.',
    scripture: [
      ['Genesis 2:15', 'God put man in the garden "to cultivate and keep it": work was given before the fall.'],
      ['Ecclesiastes 3:13', 'To eat, drink and enjoy the good of one\'s labor is God\'s gift.'],
      ['2 Thessalonians 3:10–12', 'Work quietly and earn your own bread.'],
    ],
    saint: 'The Prophet Moses, to whom the psalm is given.',
    how: 'Pray it on Monday morning, or at the start of a new job or project. The last line can be said on its own any time you start work.',
  },

  // ---- Marriage & Family -------------------------------------------------------------------
  {
    id: 'tobias-sarah', title: 'The Prayer of Tobias and Sarah', cats: ['family', 'scripture'], kind: S, ref: 'Tobit 8:5–7', web: ['Tobit', 8, 5, 7],
    text: 'Blessed are you, O God of our fathers, and blessed is your holy and glorious name forever. Let the heavens bless you, and all your creatures. You made Adam, and gave him Eve his wife for a helper and support. From them came the seed of men. You said, it is not good that the man should be alone. Let us make him a helper like him. And now, O Lord, I take not this my sister for lust, but in truth. Command that I may find mercy and grow old with her.',
    origin: 'The Book of Tobit, part of the Orthodox Old Testament, tells how young Tobias, led by the Archangel Raphael, married his kinswoman Sarah. On their wedding night they rose and prayed together before anything else. Orthodox wedding prayers remember the holy couples of the Old Testament, asking God to bless the new couple as He blessed them.',
    scripture: [
      ['Genesis 2:18, 24', 'It is not good for the man to be alone; the two become one flesh.'],
      ['Tobit 12:12–15', 'Raphael brought the prayers of Tobit and Sarah before God.'],
      ['Ephesians 5:31–32', 'Marriage is a great mystery, about Christ and the Church.'],
    ],
    saint: 'The Archangel Raphael, whose name means "God heals", who led Tobias and freed Sarah from the demon that troubled her.',
    how: 'Husbands and wives can pray it together, on their wedding day, on anniversaries, or each night. Those hoping to marry can pray it for the spouse God will give them.',
  },
  {
    id: 'for-children', title: 'A Parent\'s Prayer for Children', cats: ['family'], kind: T,
    text: 'Lord Jesus Christ, have mercy on my children (names). Keep them under your shelter, cover them from every evil, drive every enemy far from them, open the ears and eyes of their hearts, and give tenderness and humility to their hearts. Lord, we are all your creation: have pity on my children and turn them to repentance. Save them, O Lord, and have mercy on them; enlighten their minds with the light of your Gospel, guide them on the path of your commandments, and teach them, O Savior, to do your will, for you are our God. Amen.',
    origin: 'This prayer of parents for their children comes from the Russian Orthodox prayer book, and has been said by mothers and fathers for generations. It asks first for the children\'s souls: that their hearts be open, humble and turned to God.',
    scripture: [
      ['Mark 10:13–16', 'Christ took the children in His arms and blessed them.'],
      ['1 Samuel 1:27–28', 'Hannah gave Samuel, the child of her prayers, to the Lord.'],
      ['Proverbs 22:6', 'Train up a child in the way he should go.'],
      ['Job 1:5', 'Job rose early and offered sacrifice for each of his children.'],
    ],
    saint: 'The holy and righteous Joachim and Anna, parents of the Theotokos, who prayed for a child for many years and are asked to pray for parents and children.',
    how: 'Name each child, and add anything special they need today. Make the sign of the Cross over them when they sleep or leave the house; Orthodox parents bless their children this way.',
  },
  {
    id: 'for-spouse', title: 'A Prayer for Husband or Wife', cats: ['family'], kind: W,
    text: 'O Lord our God, who in the beginning made man and woman and joined them as one: I thank you for my husband (wife), (name), whom you have given me. Keep us one in heart and mind. Teach me to love as you love, patiently and kindly, not seeking my own way, quick to forgive and slow to anger. Bless our home with peace, our table with enough, and our work with fruit. Be with us in joy and in trouble, in health and in sickness, and when one of us is weak, let the other be strong. Bring us both, with our children, into your Kingdom, and let our life together give glory to you, Father, Son and Holy Spirit, now and ever and unto ages of ages. Amen.',
    origin: 'Written for AbrahamsTree, from the Scripture below and the themes of the Orthodox wedding service, in which the couple are crowned as king and queen of a little kingdom, their home, and as martyrs, who give their lives for each other.',
    scripture: [
      ['Genesis 2:24', 'The two shall become one flesh.'],
      ['1 Corinthians 13:4–7', 'Love is patient and kind, and does not seek its own.'],
      ['Ephesians 5:25', 'Husbands, love your wives, as Christ loved the Church.'],
      ['Ecclesiastes 4:9–10', 'Two are better than one: if one falls, the other lifts him up.'],
    ],
    saint: 'Sts. Peter and Fevronia of Murom, a Russian prince and his wife of the 1200s, loved for their faithfulness to each other; their feast, June 25, is kept as a day of marriage and family.',
    how: 'Pray it each night for your spouse, by name. Pray it together on your anniversary. After a quarrel, pray it before you sleep, and do not let the sun go down on your anger (Ephesians 4:26).',
  },

  // ---- Mental & Emotional ------------------------------------------------------------------
  {
    id: 'psalm-131', title: 'I Have Calmed and Quieted My Soul', cats: ['mind', 'scripture'], kind: S, ref: 'Psalm 131', web: ['Psalms', 131, 1, 3],
    text: 'Yahweh, my heart isn\'t haughty, nor my eyes lofty; nor do I concern myself with great matters, or things too wonderful for me. Surely I have stilled and quieted my soul, like a weaned child with his mother, like a weaned child is my soul within me. Israel, hope in Yahweh, from this time forward and forever more.',
    origin: 'A short Song of Ascents by David, sung by pilgrims going up to Jerusalem. In three verses it moves from letting go of what is too big for us, to rest, to hope. The Church sings the Songs of Ascents at Vespers.',
    scripture: [
      ['Matthew 11:28–30', '"Come to me, all you who labor... and I will give you rest."'],
      ['Matthew 18:3', 'Unless you become like little children, you will not enter the Kingdom.'],
      ['Isaiah 30:15', '"In quietness and in confidence shall be your strength."'],
    ],
    saint: 'The Prophet David. St. Theophan the Recluse (1815–1894), in his letters, taught anxious people to stand before God "with the mind in the heart", quietly, as this psalm does.',
    how: 'Pray it when your thoughts race. Breathe slowly, say a line, and rest in it before going on. It is short enough to learn by heart.',
  },
  {
    id: 'jesus-prayer', title: 'The Jesus Prayer', cats: ['mind', 'repent', 'growth'], kind: T,
    text: 'Lord Jesus Christ, Son of God, have mercy on me, a sinner.',
    origin: 'The monks of the Egyptian desert in the 300s and 400s taught short prayers repeated all day, so as to "pray without ceasing". St. Diadochos of Photiki (400s) taught calling on the name "Lord Jesus", and St. John Climacus (600s) wrote, "Let the remembrance of Jesus be present with each breath." On Mount Athos the prayer took the form used today. St. Gregory Palamas defended this way of prayer in the 1300s, and the Philokalia (1782) and The Way of a Pilgrim (1800s) spread it to the whole Orthodox world.',
    scripture: [
      ['Luke 18:13', 'The tax collector: "God, be merciful to me, a sinner!"'],
      ['Luke 18:38', 'The blind man: "Jesus, you son of David, have mercy on me!"'],
      ['Philippians 2:9–11', 'At the name of Jesus every knee shall bow.'],
      ['1 Thessalonians 5:17', '"Pray without ceasing."'],
    ],
    saint: 'St. Gregory Palamas, Archbishop of Thessalonica (1296–1359), the great teacher of hesychasm, the prayer of stillness; the Second Sunday of Lent is kept in his honor.',
    how: 'Say it slowly, aloud or silently, with attention to the words. Many use a prayer rope (a knotted cord of 33, 50 or 100 knots), saying the prayer once on each knot. Say it on the bus, at work, when you can\'t sleep, or when you are afraid. Don\'t chase feelings or special experiences; and ask your priest before trying breathing methods.',
  },
  {
    id: 'philaret', title: 'The Daily Prayer of St. Philaret of Moscow', cats: ['mind', 'growth'], kind: T,
    text: 'O Lord, I do not know what to ask of you. You alone know what I truly need. You love me more than I know how to love myself. Father, give your servant what I do not know how to ask. I do not dare to ask for a cross or for comfort; I only stand before you. My heart is open to you. You see needs I cannot see. Look on me, and do with me as your mercy wills. Wound me and heal me, cast me down and raise me up. I bow in silence before your holy will and your ways I cannot understand. I offer myself to you as a sacrifice. I put all my hope in you. I have no other desire than to do your will. Teach me to pray. Pray yourself in me. Amen.',
    origin: 'St. Philaret (Drozdov), Metropolitan of Moscow (1782–1867), was the greatest Russian bishop of his age and the author of the Russian catechism. He wrote this prayer for himself, and it was found and loved after his death. It is a prayer of complete trust, for times when we do not know what to pray for.',
    scripture: [
      ['Romans 8:26–27', 'We don\'t know how to pray as we ought, but the Spirit prays for us.'],
      ['Matthew 6:8', 'Your Father knows what you need before you ask Him.'],
      ['Romans 12:1', 'Present your bodies a living sacrifice.'],
      ['Luke 22:42', '"Not my will, but yours, be done."'],
    ],
    saint: 'St. Philaret of Moscow, who wrote it.',
    how: 'Pray it when you are confused, grieving, or facing a choice and don\'t know what to want. Then be still for a minute before God without asking for anything.',
  },

  // ---- Protection --------------------------------------------------------------------------
  {
    id: 'psalm-91', title: 'He Who Dwells in the Secret Place', cats: ['protection', 'scripture'], kind: S, ref: 'Psalm 91', web: ['Psalms', 91, 1, 16],
    text: 'He who dwells in the secret place of the Most High will rest in the shadow of the Almighty. I will say of Yahweh, "He is my refuge and my fortress; my God, in whom I trust." For he will deliver you from the snare of the fowler, and from the deadly pestilence. He will cover you with his feathers. Under his wings you will take refuge. His faithfulness is your shield and rampart. You shall not be afraid of the terror by night, nor of the arrow that flies by day; nor of the pestilence that walks in darkness, nor of the destruction that wastes at noonday. A thousand may fall at your side, and ten thousand at your right hand; but it will not come near you. You will only look with your eyes, and see the recompense of the wicked. Because you have made Yahweh your refuge, and the Most High your dwelling place, no evil shall happen to you, neither shall any plague come near your dwelling. For he will put his angels in charge of you, to guard you in all your ways. They will bear you up in their hands, so that you won\'t dash your foot against a stone. You will tread on the lion and cobra. You will trample the young lion and the serpent underfoot. "Because he has set his love on me, therefore I will deliver him. I will set him on high, because he has known my name. He will call on me, and I will answer him. I will be with him in trouble. I will deliver him, and honor him. I will satisfy him with long life, and show him my salvation."',
    origin: 'The great psalm of God\'s protection. The Church reads it every day at the Sixth Hour, at noon, and at Compline before sleep. Many Orthodox Christians say it before travel, surgery, or any danger, and some carry it written on a belt or card.',
    scripture: [
      ['Matthew 4:5–7', 'The devil quoted verses 11–12 to tempt Christ, who answered, "You shall not test the Lord."'],
      ['Psalm 46:1', '"God is our refuge and strength."'],
      ['Luke 13:34', 'Christ longs to gather His people as a hen gathers her chicks under her wings.'],
    ],
    saint: 'No single saint is tied to it. St. Athanasius the Great, in his Letter to Marcellinus, taught Christians to take the Psalms as their own words in every trouble.',
    how: 'Pray it in the evening or before any danger. Notice that the protection is for those who "dwell" with God: it is a call to stay close to Him, not a charm. Read the last three verses as God speaking to you.',
  },
  {
    id: 'guardian-angel', title: 'Prayer to the Guardian Angel', cats: ['protection', 'evening'], kind: T,
    text: 'O Angel of God, my holy guardian, given to me by God from heaven to keep me: I pray you earnestly, enlighten me this day (night), guard me from every evil, guide me to every good deed, and set me on the path of salvation. Amen.',
    origin: 'Orthodox Christians believe that God gives each of the baptized a guardian angel. This short prayer to that angel is said in the morning and at night in Slavic and Greek prayer books alike. The Church keeps the feast of the Archangel Michael and all the bodiless powers on November 8.',
    scripture: [
      ['Matthew 18:10', 'The angels of the little ones always see the face of the Father.'],
      ['Psalm 91:11', 'He will put His angels in charge of you, to guard you.'],
      ['Hebrews 1:14', 'Angels are ministering spirits sent to serve those who will inherit salvation.'],
      ['Acts 12:15', 'The early Christians spoke of Peter\'s angel.'],
    ],
    saint: 'St. Basil the Great wrote that an angel stands beside every believer as guardian and shepherd. The Archangel Michael leads the heavenly hosts.',
    how: 'Say it every morning and every night. Thank your angel too, and ask forgiveness when you have grieved him by sin, as the longer morning prayers do.',
  },
  {
    id: 'precious-cross', title: 'Prayer to the Precious Cross (Let God Arise)', cats: ['protection'], kind: T,
    text: 'Let God arise, let His enemies be scattered; let those who hate Him flee from before His face. As smoke vanishes, let them vanish; as wax melts before the fire, so let the demons perish before the face of those who love God and sign themselves with the sign of the Cross, and who say with gladness: Rejoice, most precious and life-giving Cross of the Lord, which drives away the demons by the power of our Lord Jesus Christ crucified on you, who went down to hell and trampled the power of the devil, and gave us you, His precious Cross, to drive away every enemy. O most precious and life-giving Cross of the Lord, help me, with the holy Lady Virgin Theotokos and with all the saints, unto the ages. Amen.',
    origin: 'This prayer, said at the end of the evening prayers in the Slavic tradition, begins with the first verses of Psalm 68 and goes on to praise the Cross, through which Christ defeated the devil. Christians have signed themselves with the Cross since the earliest centuries; Tertullian, about 200, writes of it at every coming and going.',
    scripture: [
      ['Psalm 68:1–2', '"Let God arise! Let his enemies be scattered!"'],
      ['1 Corinthians 1:18', 'The word of the Cross is the power of God to those being saved.'],
      ['Colossians 2:14–15', 'On the Cross Christ disarmed the powers and triumphed over them.'],
      ['Galatians 6:14', '"Far be it from me to boast, except in the cross of our Lord Jesus Christ."'],
    ],
    saint: 'St. Helen, Equal to the Apostles, mother of Emperor Constantine, who found the Cross in Jerusalem about 326. The Exaltation of the Cross is kept on September 14.',
    how: 'Say it at night, or whenever you are afraid, and make the sign of the Cross over yourself, your bed or your home as you say it. Some sign the four sides of the room.',
  },

  // ---- Scriptural ------------------------------------------------------------------------------
  {
    id: 'magnificat', title: 'The Song of the Theotokos (Magnificat)', cats: ['scripture', 'saints'], kind: S, ref: 'Luke 1:46–55', web: ['Luke', 1, 46, 55],
    text: 'My soul magnifies the Lord. My spirit has rejoiced in God my Savior, for he has looked at the humble state of his servant. For behold, from now on, all generations will call me blessed. For he who is mighty has done great things for me. Holy is his name. His mercy is for generations of generations on those who fear him. He has shown strength with his arm. He has scattered the proud in the imagination of their hearts. He has put down princes from their thrones. And has exalted the lowly. He has filled the hungry with good things. He has sent the rich away empty. He has given help to Israel, his servant, that he might remember mercy, As he spoke to our fathers, to Abraham and his offspring forever.',
    origin: 'Mary sang this when she visited her cousin Elizabeth, who greeted her as "the mother of my Lord". At Matins the Church sings it every day before the Ninth Ode of the canon, with the refrain "More honorable than the cherubim", while the deacon censes the church.',
    scripture: [
      ['1 Samuel 2:1–10', 'Hannah\'s song, which Mary\'s song echoes: God lifts the lowly and humbles the proud.'],
      ['Luke 1:39–45', 'The visit to Elizabeth, when John leaped in her womb.'],
      ['Genesis 22:17–18', 'God\'s promise to Abraham and his offspring.'],
    ],
    saint: 'The Most Holy Theotokos, who first sang it.',
    how: 'Stand and pray it in the morning, as the Church does. Say it as your own thanks for what God has done for you, and notice who God lifts up.',
  },
  {
    id: 'nunc-dimittis', title: 'The Song of Simeon', cats: ['scripture', 'evening'], kind: S, ref: 'Luke 2:29–32', web: ['Luke', 2, 29, 32],
    text: 'Now you are releasing your servant, Master, according to your word, in peace; for my eyes have seen your salvation, which you have prepared before the face of all peoples; a light for revelation to the nations, and the glory of your people Israel.',
    origin: 'The old man Simeon had been promised he would not die until he saw the Messiah. When Mary and Joseph brought the forty-day-old Jesus to the Temple, Simeon took Him in his arms and said these words. The Church says them at the end of every Vespers, as the day closes, and keeps the Meeting of the Lord in the Temple on February 2.',
    scripture: [
      ['Luke 2:25–35', 'The whole story of Simeon in the Temple.'],
      ['Isaiah 49:6', 'The Servant of the Lord is "a light to the nations".'],
      ['Isaiah 52:10', 'All the ends of the earth shall see the salvation of our God.'],
    ],
    saint: 'St. Simeon the God-receiver. An old tradition says he was one of the seventy elders who translated the Hebrew Scriptures into Greek (the Septuagint).',
    how: 'Pray it at evening, and at the end of the day, giving the day back to God. Think of it also as a prayer for a peaceful death.',
  },
  {
    id: 'psalm-23', title: 'The Lord Is My Shepherd', cats: ['grief', 'scripture', 'mind'], kind: S, ref: 'Psalm 23', web: ['Psalms', 23, 1, 6],
    text: 'Yahweh is my shepherd: I shall lack nothing. He makes me lie down in green pastures. He leads me beside still waters. He restores my soul. He guides me in the paths of righteousness for his name\'s sake. Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me. Your rod and your staff, they comfort me. You prepare a table before me in the presence of my enemies. You anoint my head with oil. My cup runs over. Surely goodness and loving kindness shall follow me all the days of my life, and I will dwell in Yahweh\'s house forever.',
    origin: 'David, once a shepherd, wrote this psalm of trust. The Church reads it in the prayers before Holy Communion. St. Cyril of Jerusalem (300s) taught the newly baptized that the "table", the "oil" and the "cup" point to the Eucharist and to chrismation.',
    scripture: [
      ['John 10:11–14', '"I am the good shepherd."'],
      ['Ezekiel 34:11–16', 'God Himself will seek and shepherd His sheep.'],
      ['Revelation 7:17', 'The Lamb will shepherd them and lead them to springs of living water.'],
    ],
    saint: 'The Prophet David; St. Cyril of Jerusalem for its meaning in the Mysteries.',
    how: 'Pray it in grief, in fear, in hospital, or at a grave. Say "you are with me" slowly. Many learn it by heart to have it in the dark.',
  },

  // ---- Repentance --------------------------------------------------------------------------
  {
    id: 'ephrem', title: 'The Prayer of St. Ephrem the Syrian', cats: ['repent', 'seasons'], kind: T,
    text: 'O Lord and Master of my life, take from me the spirit of sloth, despair, lust of power, and idle talk. (Prostration)\nBut give rather the spirit of chastity, humility, patience, and love to your servant. (Prostration)\nYes, O Lord and King, grant me to see my own sins and not to judge my brother, for you are blessed unto ages of ages. Amen. (Prostration)',
    origin: 'St. Ephrem (about 306–373) was a deacon in Nisibis and Edessa in Syria, a poet called "the Harp of the Spirit", who wrote hundreds of hymns. This short prayer, given his name, is said at the weekday services of Great Lent with prostrations to the ground, and is the prayer most Orthodox Christians think of when they think of Lent.',
    scripture: [
      ['Galatians 5:22–23', 'The fruit of the Spirit: love, patience, gentleness and self-control.'],
      ['Matthew 7:1–5', 'Do not judge; take the log out of your own eye first.'],
      ['Matthew 12:36', 'We will give account for every idle word.'],
      ['Psalm 19:12–13', '"Forgive me from hidden errors."'],
    ],
    saint: 'St. Ephrem the Syrian, whose feast is January 28.',
    how: 'In Lent: say each of the three parts with a full prostration. Then bow from the waist twelve times, saying each time, "O God, cleanse me, a sinner." Then say the whole prayer again with one last prostration. If you cannot prostrate, bow deeply.',
  },
  {
    id: 'psalm-51', title: 'Have Mercy on Me, O God', cats: ['repent', 'scripture'], kind: S, ref: 'Psalm 51:1–17', web: ['Psalms', 51, 1, 17],
    text: 'Have mercy on me, God, according to your loving kindness. According to the multitude of your tender mercies, blot out my transgressions. Wash me thoroughly from my iniquity. Cleanse me from my sin. For I know my transgressions. My sin is constantly before me. Against you, and you only, I have sinned, and done that which is evil in your sight; that you may be proved right when you speak, and justified when you judge. Behold, I was born in iniquity. In sin my mother conceived me. Behold, you desire truth in the inward parts. You teach me wisdom in the inmost place. Purify me with hyssop, and I will be clean. Wash me, and I will be whiter than snow. Let me hear joy and gladness, That the bones which you have broken may rejoice. Hide your face from my sins, and blot out all of my iniquities. Create in me a clean heart, O God. Renew a right spirit within me. Don\'t throw me from your presence, and don\'t take your holy Spirit from me. Restore to me the joy of your salvation. Uphold me with a willing spirit. Then I will teach transgressors your ways. Sinners shall be converted to you. Deliver me from the guilt of bloodshed, O God, the God of my salvation. My tongue shall sing aloud of your righteousness. Lord, open my lips. My mouth shall declare your praise. For you don\'t delight in sacrifice, or else I would give it. You have no pleasure in burnt offering. The sacrifices of God are a broken spirit. A broken and contrite heart, O God, you will not despise.',
    origin: 'David wrote this psalm after the prophet Nathan confronted him over his sin with Bathsheba and the death of her husband Uriah. It is the psalm of repentance above all others: the Church reads it at the Third Hour, at Matins, at the Midnight Office, while the church is censed, and before confession.',
    scripture: [
      ['2 Samuel 12:1–13', 'Nathan\'s parable and David\'s confession, "I have sinned against Yahweh."'],
      ['Luke 15:11–24', 'The prodigal son comes home and the father runs to meet him.'],
      ['1 John 1:9', 'If we confess our sins, He is faithful to forgive us.'],
    ],
    saint: 'The Prophet and King David, who wrote it.',
    how: 'Pray it before confession, in Lent, and whenever you have fallen. Don\'t rush: let one line at a time sink in. End with hope: God does not despise a broken heart.',
  },
  {
    id: 'manasseh', title: 'The Prayer of Manasseh', cats: ['repent', 'scripture'], kind: S, ref: 'Prayer of Manasseh 11–14', web: ['Prayer of Manasses', 1, 11, 14],
    text: 'Now therefore I bow the knee of my heart, beseeching you of grace. I have sinned, O Lord, I have sinned, and I acknowledge my iniquities: but, I humbly beseech you, forgive me, O Lord, forgive me, and destroy me not with my iniquities. Be not angry with me forever, by reserving evil for me; neither condemn me into the lower parts of the earth. For you, O Lord, are the God of those who repent; and in me you will show all your goodness: for you will save me, that am unworthy, according to your great mercy.',
    origin: 'Manasseh was the worst of the kings of Judah: he worshiped idols and shed innocent blood. Carried off in chains to Babylon, he humbled himself and prayed, and God heard him and brought him home (2 Chronicles 33). The Orthodox Church keeps his prayer in the Old Testament and reads it at Great Compline in Lent, as proof that no one is beyond repentance.',
    scripture: [
      ['2 Chronicles 33:10–13', 'Manasseh humbled himself greatly, and God heard his prayer.'],
      ['Ezekiel 18:21–23', 'God takes no pleasure in the death of the wicked, but that he should turn and live.'],
      ['Luke 15:7', 'There is joy in heaven over one sinner who repents.'],
    ],
    saint: 'King Manasseh himself, the great example of repentance. St. Mary of Egypt, whose life is read in the fifth week of Lent, is the Church\'s other great sign that God receives even the worst sinner.',
    how: 'Read the whole prayer (all fifteen verses) in Lent, or these verses before confession. "I bow the knee of my heart": the humility is inward first.',
  },

  // ---- Grief & Loss ------------------------------------------------------------------------
  {
    id: 'god-of-spirits', title: 'Prayer for the Departed', cats: ['grief'], kind: T,
    text: 'O God of spirits and of all flesh, who trampled down death, overthrew the devil and gave life to your world: give rest to the soul of your departed servant (name), in a place of light, a place of green pasture, a place of refreshment, from which all pain, sorrow and sighing have fled away. Forgive every sin he (she) committed in word, deed or thought, for you are a good God who loves mankind; for there is no one who lives and does not sin, and you alone are without sin. Your righteousness is everlasting, and your word is truth. For you are the resurrection, the life and the repose of your departed servant (name), O Christ our God, and to you we give glory, with your Father who is without beginning and your all-holy, good and life-giving Spirit, now and ever and unto ages of ages. Amen.',
    origin: 'This prayer is said at every Orthodox funeral and memorial service (panikhida). Its picture of "a place of light, a place of green pasture, a place of refreshment" is found in very old Christian prayers for the dead. The Church prays for the departed because love does not end at death, and Christ has broken death\'s power.',
    scripture: [
      ['Numbers 27:16', 'Moses prays to "Yahweh, the God of the spirits of all flesh".'],
      ['Psalm 23:2', 'Green pastures and still waters.'],
      ['Isaiah 35:10', 'Sorrow and sighing shall flee away.'],
      ['John 11:25', '"I am the resurrection and the life."'],
    ],
    saint: 'No one saint is tied to it. St. John of Damascus wrote many of the hymns of the funeral service, and the Church keeps several Saturdays of Souls each year to pray for all the departed.',
    how: 'Say it with the name of the departed, especially on the third, ninth and fortieth days after death and on the anniversary. Light a candle, give alms in their memory, and ask the priest to commemorate them at the Liturgy. End with "Memory eternal!"',
  },
  {
    id: 'with-the-saints', title: 'With the Saints Give Rest', cats: ['grief'], kind: T,
    text: 'With the saints give rest, O Christ, to the soul of your servant, where there is neither sickness, nor sorrow, nor sighing, but life everlasting.\nMemory eternal! (Three times)',
    origin: 'This is the kontakion sung at Orthodox funerals and memorials, one of the most moving moments of the service. Its author is not known. "Memory eternal" asks that the departed be remembered forever by God, for to be remembered by God is to live.',
    scripture: [
      ['Revelation 21:4', 'God will wipe away every tear; there will be no more death, sorrow or pain.'],
      ['Isaiah 51:11', 'Sorrow and sighing shall flee away.'],
      ['Luke 23:42–43', '"Jesus, remember me." "Today you will be with me in Paradise."'],
    ],
    saint: 'No one saint is known as its author.',
    how: 'Sing or say it at the graveside, at a memorial, or at home when you remember someone who has died. It is short enough to say each day for the departed you love.',
  },
  {
    id: 'mercies-new', title: 'His Mercies Are New Every Morning', cats: ['grief', 'scripture'], kind: S, ref: 'Lamentations 3:22–26', web: ['Lamentations', 3, 22, 26],
    text: 'It is because of Yahweh\'s loving kindnesses that we are not consumed, because his compassion doesn\'t fail. They are new every morning. Great is your faithfulness. "Yahweh is my portion," says my soul. "Therefore I will hope in him." Yahweh is good to those who wait for him, to the soul who seeks him. It is good that a man should hope and quietly wait for the salvation of Yahweh.',
    origin: 'The Book of Lamentations mourns the fall of Jerusalem in 586 BC; tradition gives it to the Prophet Jeremiah. In the middle of the grief, at its very center, come these verses of hope. They show that grief and faith can live in the same heart.',
    scripture: [
      ['Matthew 5:4', '"Blessed are those who mourn, for they shall be comforted."'],
      ['John 11:35', 'Jesus wept at the tomb of Lazarus.'],
      ['1 Thessalonians 4:13–14', 'We grieve, but not as those who have no hope.'],
    ],
    saint: 'The Prophet Jeremiah, "the weeping prophet".',
    how: 'Pray it in the mornings after a loss, when waking is hardest. It is all right to bring your grief and your questions to God first, as Lamentations does.',
  },

  // ---- Saints & Intercession ---------------------------------------------------------------
  {
    id: 'axion-estin', title: 'It Is Truly Right (Axion Estin)', cats: ['saints'], kind: T,
    text: 'It is truly right to bless you, O Theotokos, ever-blessed and most pure, and the Mother of our God. More honorable than the cherubim, and more glorious beyond compare than the seraphim, without corruption you gave birth to God the Word: true Theotokos, we magnify you.',
    origin: 'The second part, "More honorable than the cherubim", was written by St. Cosmas the Hymnographer in the 700s. The first part, tradition says, was given on Mount Athos in the 900s: a young monk keeping vigil alone in his cell near Karyes was visited by a stranger who sang the hymn beginning with "It is truly right", and wrote the words on a stone with his finger. The stranger was the Archangel Gabriel. The icon before which it was sung, called "Axion Estin", is still kept at Karyes. It is sung at every Divine Liturgy.',
    scripture: [
      ['Luke 1:28, 48', '"Rejoice, you highly favored one!" "All generations will call me blessed."'],
      ['Isaiah 6:2–3', 'The seraphim around God\'s throne.'],
      ['Ezekiel 10:1–4', 'The cherubim and the glory of the Lord.'],
      ['John 1:14', 'The Word became flesh.'],
    ],
    saint: 'The Archangel Gabriel, who gave it, and St. Cosmas the Hymnographer, who wrote "More honorable than the cherubim".',
    how: 'Say it at the end of morning and evening prayers, and after meals. Bow when you say "we magnify you".',
  },
  {
    id: 'rejoice-theotokos', title: 'Rejoice, O Virgin Theotokos', cats: ['saints', 'daily'], kind: T,
    text: 'Rejoice, O Virgin Theotokos, Mary full of grace, the Lord is with you. Blessed are you among women, and blessed is the fruit of your womb, for you have borne the Savior of our souls.',
    origin: 'This greeting to the Mother of God joins the words of the Archangel Gabriel and of Elizabeth from the Gospel of Luke, and adds why she is blessed: she bore our Savior. It is sung at Vespers on the eve of feasts, when the five loaves are blessed, and said in the daily prayers.',
    scripture: [
      ['Luke 1:28', 'Gabriel: "Rejoice, you highly favored one! The Lord is with you."'],
      ['Luke 1:42', 'Elizabeth: "Blessed are you among women, and blessed is the fruit of your womb!"'],
      ['Matthew 1:21', '"He shall save his people from their sins."'],
    ],
    saint: 'St. Seraphim of Sarov (1754–1833) gave people who could not keep a long rule a short one: the Lord\'s Prayer three times, this prayer three times, and the Creed once, morning, noon and evening.',
    how: 'Use St. Seraphim\'s rule on busy days. Some say it many times on a prayer rope, as others say the Jesus Prayer.',
  },
  {
    id: 'beneath-compassion', title: 'Beneath Your Compassion', cats: ['saints', 'protection'], kind: T,
    text: 'Beneath your compassion we take refuge, O Theotokos. Do not despise our prayers in our need, but deliver us from danger, O only pure, only blessed one.',
    origin: 'This is the oldest known prayer to the Mother of God. It was found written in Greek on a scrap of papyrus from Egypt (now in the John Rylands Library in Manchester), dated by most scholars to the 200s or 300s, during or just after the age of persecution. It already calls Mary "Theotokos", Mother of God, more than a century before the Council of Ephesus (431) defended that name. It is still sung in Orthodox services today.',
    scripture: [
      ['John 19:26–27', 'From the Cross Christ gave His mother to the beloved disciple, and to us.'],
      ['John 2:1–11', 'At Cana she brought the need to her Son: "They have no wine."'],
      ['Psalm 57:1', '"In the shadow of your wings, I will take refuge."'],
    ],
    saint: 'The Most Holy Theotokos. The feast of her Protection (Pokrov), October 1, recalls her spreading her veil over the faithful in Constantinople, seen by St. Andrew the Fool-for-Christ.',
    how: 'Pray it in any danger, for yourself or others. It is short enough to say in a moment of fear.',
  },
  {
    id: 'patron-saint', title: 'Prayer to Your Patron Saint', cats: ['saints'], kind: T,
    text: 'Pray to God for me, O holy (name), well-pleasing to God, for I turn to you, the speedy helper and intercessor for my soul.',
    origin: 'At baptism every Orthodox Christian receives a saint\'s name, and that saint becomes a friend and patron for life. This short prayer is said in the morning and evening prayers. Orthodox Christians keep their saint\'s feast as their "name day", often more than their birthday.',
    scripture: [
      ['James 5:16', 'The prayer of a righteous person is powerful.'],
      ['Hebrews 12:1', 'We are surrounded by a great cloud of witnesses.'],
      ['Revelation 5:8', 'The saints in heaven offer the prayers of the saints like incense.'],
      ['Luke 20:38', 'God is the God of the living: all are alive to Him.'],
    ],
    saint: 'Your own patron saint. If you don\'t have one, ask your priest, or choose a saint whose life speaks to you.',
    how: 'Say it every morning and evening with your saint\'s name. Read your saint\'s life, keep their icon, and go to church on their feast day.',
  },

  // ---- Liturgical Seasons ------------------------------------------------------------------
  {
    id: 'christ-is-risen', title: 'Christ Is Risen (the Paschal Troparion)', cats: ['seasons'], kind: T,
    text: 'Christ is risen from the dead, trampling down death by death, and upon those in the tombs bestowing life! (Three times)',
    origin: 'This is the hymn of Pascha, the feast of feasts. It is sung over and over at the midnight service of the Resurrection, and every day for forty days until the Ascension, when it takes the place of "O Heavenly King" at the start of all prayers. Orthodox Christians greet each other in this season with "Christ is risen!" and answer "Truly He is risen!"',
    scripture: [
      ['1 Corinthians 15:20–22, 54–57', 'Christ is risen, the first fruits; death is swallowed up in victory.'],
      ['Hebrews 2:14–15', 'Through death He destroyed the one who had the power of death.'],
      ['Hosea 13:14', '"Death, where are your plagues? Sheol, where is your destruction?"'],
      ['1 Peter 3:18–19', 'Christ went and preached to the spirits in prison.'],
    ],
    saint: 'St. John Chrysostom, whose Paschal sermon ("O death, where is your sting?") is read at every Paschal Matins; and St. Mary Magdalene, the first to see the risen Lord.',
    how: 'From Pascha to the Ascension, begin every prayer with it three times, instead of "O Heavenly King". Sing it if you can. Greet others with "Christ is risen!"',
  },
  {
    id: 'nativity-kontakion', title: 'Kontakion of the Nativity', cats: ['seasons'], kind: T,
    text: 'Today the Virgin gives birth to Him who is above all being, and the earth offers a cave to Him whom no one can approach. Angels with shepherds give glory, and the wise men journey with the star; for to us is born a little Child, God before the ages.',
    origin: 'St. Romanos the Melodist, a deacon in Constantinople in the 500s, had no gift for singing. Tradition says that on the eve of Christmas the Mother of God appeared to him in a dream and gave him a scroll to eat; the next morning he went up and sang this hymn, and went on to write hundreds more. It is sung from Christmas until the leave-taking of the feast.',
    scripture: [
      ['Luke 2:7–20', 'The manger, the angels and the shepherds.'],
      ['Matthew 2:1–11', 'The wise men follow the star.'],
      ['Isaiah 9:6', '"For to us a child is born... Mighty God, Everlasting Father."'],
      ['1 Timothy 6:16', 'He dwells in unapproachable light.'],
    ],
    saint: 'St. Romanos the Melodist, whose feast is October 1.',
    how: 'Sing or say it through the Christmas season, at the start of meals and before the icon of the Nativity. Think of the cave and the Child: God made Himself small for us.',
  },
  {
    id: 'bridegroom', title: 'Behold, the Bridegroom Comes', cats: ['seasons'], kind: T,
    text: 'Behold, the Bridegroom comes at midnight, and blessed is the servant whom He shall find watching; but unworthy is the one whom He shall find careless. Beware, then, O my soul, and do not be weighed down with sleep, lest you be given over to death and shut out of the Kingdom. But rouse yourself and cry: Holy, holy, holy are you, O our God; through the Theotokos, have mercy on us.',
    origin: 'This is the troparion of the first days of Holy Week. At the services called Bridegroom Matins, sung on the evenings of Palm Sunday, Holy Monday and Holy Tuesday, the priest carries the icon of Christ the Bridegroom, crowned with thorns, into the church while this is sung.',
    scripture: [
      ['Matthew 25:1–13', 'The parable of the wise and foolish virgins.'],
      ['Luke 12:35–37', 'Blessed are the servants whom the master finds watching.'],
      ['Mark 13:35–37', '"Watch, for you don\'t know when the lord of the house is coming."'],
    ],
    saint: 'No one saint is tied to it. Its icon is Christ Himself, the Bridegroom.',
    how: 'Pray it in Holy Week, and any night as a call to stay awake in faith. It is a good prayer to say before sleep, which the Fathers call a picture of death.',
  },

  // ---- Travel & Safety ---------------------------------------------------------------------
  {
    id: 'travelers', title: 'Prayer Before a Journey', cats: ['travel'], kind: T,
    text: 'O Lord Jesus Christ our God, the true and living Way, who journeyed with Luke and Cleopas to Emmaus: journey also, O Master, with your servant(s) (names). Send them an angel of peace, as you sent the Archangel Raphael to Tobias, to guard and guide them, and keep them from every evil, seen and unseen; and bring them back safely, in peace and health, to the glory of your name. For you are our way, our truth and our life, and to you we give glory, with your Father without beginning and your all-holy, good and life-giving Spirit, now and ever and unto ages of ages. Amen.',
    origin: 'The Orthodox Book of Needs has prayers for those setting out on a journey. This one, in the same spirit, recalls the two journeys in Scripture where God went with travelers: the risen Christ with the two disciples on the road to Emmaus, and the Archangel Raphael with young Tobias.',
    scripture: [
      ['Luke 24:13–35', 'The risen Christ walks with two disciples to Emmaus.'],
      ['Tobit 5:4–16', 'Raphael goes with Tobias on his journey.'],
      ['John 14:6', '"I am the way, the truth, and the life."'],
      ['Genesis 28:15', 'God to Jacob: "I am with you, and will keep you, wherever you go."'],
    ],
    saint: 'St. Nicholas of Myra, protector of travelers (next prayer), and the Archangel Raphael.',
    how: 'Say it before a trip, alone or with the family at the door, and make the sign of the Cross over those leaving. Many ask the priest to bless a car with holy water. Pray it again when you arrive safely.',
  },
  {
    id: 'psalm-121', title: 'I Lift Up My Eyes to the Hills', cats: ['travel', 'scripture', 'protection'], kind: S, ref: 'Psalm 121', web: ['Psalms', 121, 1, 8],
    text: 'I will lift up my eyes to the hills. Where does my help come from? My help comes from Yahweh, who made heaven and earth. He will not allow your foot to be moved. He who keeps you will not slumber. Behold, he who keeps Israel will neither slumber nor sleep. Yahweh is your keeper. Yahweh is your shade on your right hand. The sun will not harm you by day, nor the moon by night. Yahweh will keep you from all evil. He will keep your soul. Yahweh will keep your going out and your coming in, from this time forward, and forever more.',
    origin: 'One of the fifteen Songs of Ascents (Psalms 120–134), sung by pilgrims on the long road up to Jerusalem for the feasts. It is the traveler\'s psalm: the Lord keeps you on the road and never sleeps.',
    scripture: [
      ['Deuteronomy 31:8', 'The Lord goes before you; He will not fail you.'],
      ['Isaiah 43:2', 'When you pass through the waters, I will be with you.'],
      ['Psalm 91:11', 'His angels guard you in all your ways.'],
    ],
    saint: 'No single saint is tied to it.',
    how: 'Pray it before leaving home and on the road. Say the last verse as a blessing over others as they leave: "The Lord will keep your going out and your coming in."',
  },
  {
    id: 'nicholas', title: 'Troparion to St. Nicholas', cats: ['travel', 'saints'], kind: T,
    text: 'The truth of your deeds revealed you to your flock as a rule of faith, an image of meekness and a teacher of self-control. Therefore you gained the heights by humility, and riches by poverty. O holy father Nicholas, intercede with Christ God that our souls may be saved.',
    origin: 'This troparion is the hymn for holy bishops, sung above all for St. Nicholas, Archbishop of Myra in Lycia in the 300s. He is remembered for secretly giving three bags of gold so that three poor sisters would not be sold, for defending the innocent, and, on a voyage to the Holy Land, for calming a storm at sea. Sailors and travelers have called on him ever since.',
    scripture: [
      ['Matthew 8:23–27', 'Christ calms the storm on the sea.'],
      ['Matthew 6:3–4', 'Give in secret, and your Father will reward you.'],
      ['1 Timothy 3:2–3', 'A bishop must be gentle, self-controlled and not greedy.'],
    ],
    saint: 'St. Nicholas the Wonderworker, whose feasts are December 6 and May 9 (the bringing of his relics to Bari).',
    how: 'Ask his prayers before travel, especially by sea or air. Many keep a small icon of St. Nicholas in the car. Follow his example by giving to someone in secret.',
  },

  // ---- Thanksgiving ------------------------------------------------------------------------
  {
    id: 'psalm-100', title: 'Enter His Gates With Thanksgiving', cats: ['thanks', 'scripture'], kind: S, ref: 'Psalm 100', web: ['Psalms', 100, 1, 5],
    text: 'Shout for joy to Yahweh, all you lands! Serve Yahweh with gladness. Come before his presence with singing. Know that Yahweh, he is God. It is he who has made us, and we are his. We are his people, and the sheep of his pasture. Enter into his gates with thanksgiving, into his courts with praise. Give thanks to him, and bless his name. For Yahweh is good. His loving kindness endures forever, his faithfulness to all generations.',
    origin: 'Its title in the Bible is "A Psalm of thanksgiving". It was sung as worshipers entered the Temple courts with their thank offerings. In five verses it gives three reasons to give thanks: God made us, we are His, and He is good.',
    scripture: [
      ['Psalm 136:1', '"Give thanks to Yahweh, for he is good, for his loving kindness endures forever."'],
      ['Luke 17:15–18', 'One leper of ten came back to give thanks.'],
      ['Hebrews 13:15', 'Offer a sacrifice of praise continually.'],
    ],
    saint: 'No single saint is tied to it.',
    how: 'Pray it on your way into church, or at the start of a day you\'re grateful for. Say it aloud and with joy: it is a psalm meant to be shouted.',
  },
  {
    id: 'glory-for-all', title: 'Glory to God for All Things', cats: ['thanks'], kind: T,
    text: 'Glory to God for all things!',
    origin: 'These were the last words of St. John Chrysostom, Archbishop of Constantinople. Exiled for preaching against the sins of the rich and powerful, he was forced to march in the heat to the far edge of the empire, and died on the way at Comana in Pontus on September 14, 407. He gave thanks for everything, even for that. A much-loved Akathist of thanksgiving, written in Russia in the 1900s, takes his words as its refrain.',
    scripture: [
      ['1 Thessalonians 5:18', '"In everything give thanks, for this is the will of God."'],
      ['Ephesians 5:20', 'Give thanks always for all things in the name of our Lord Jesus Christ.'],
      ['Job 1:21', '"Yahweh gave, and Yahweh has taken away. Blessed be Yahweh\'s name."'],
    ],
    saint: 'St. John Chrysostom, whose feasts are November 13 and, with the Three Hierarchs, January 30.',
    how: 'Say it at any moment: when something good happens, and, harder, when something bad does. Let it become a habit of the mouth until it becomes a habit of the heart.',
  },
  {
    id: 'after-communion', title: 'Thanksgiving After Holy Communion', cats: ['thanks', 'growth'], kind: T,
    text: 'I thank you, O Lord my God, that you have not rejected me, a sinner, but have made me worthy to share in your holy Mysteries. I thank you that you have allowed me, unworthy as I am, to receive your most pure and heavenly Gifts. O Master who loves mankind, who died and rose again for our sake and gave us these awesome and life-giving Mysteries for the good and the holiness of our souls and bodies: let them be for me the healing of soul and body, the driving away of every enemy, the light of the eyes of my heart, the peace of my soul, faith unashamed, love without pretense, the fulfilling of wisdom, the keeping of your commandments, growth in your grace, and a home in your Kingdom. Amen.',
    origin: 'This is the first of the Prayers of Thanksgiving after Holy Communion, read in church after the Liturgy or at home. Its author is not known; the second of these prayers is given to St. Basil the Great. The prayers are short on purpose: the Fathers warn against wasting the grace of Communion by rushing straight back into chatter.',
    scripture: [
      ['John 6:54–56', '"He who eats my flesh and drinks my blood has eternal life."'],
      ['1 Corinthians 11:23–26', 'The Lord\'s Supper, handed down by St. Paul.'],
      ['Ephesians 1:18', 'That the eyes of your hearts may be enlightened.'],
    ],
    saint: 'St. Basil the Great, author of the second prayer of thanksgiving.',
    how: 'Read it after Communion, in church or as soon as you get home. Keep the rest of the day quiet if you can, and avoid quarrels.',
  },

  // ---- Spiritual Growth --------------------------------------------------------------------
  {
    id: 'before-gospel', title: 'Prayer Before Reading Scripture', cats: ['growth'], kind: T,
    text: 'Shine within our hearts, O Master who loves mankind, the pure light of your divine knowledge, and open the eyes of our mind to understand your Gospel teachings. Plant in us also the fear of your blessed commandments, so that, trampling down all fleshly desires, we may live a spiritual life, thinking and doing all that pleases you. For you are the light of our souls and bodies, O Christ our God, and to you we give glory, with your Father who is without beginning and your all-holy, good and life-giving Spirit, now and ever and unto ages of ages. Amen.',
    origin: 'The priest says this prayer quietly at every Divine Liturgy, just before the Gospel is read. Orthodox Christians also say it at home before reading the Bible, so that they read with the mind of the Church and a heart ready to obey.',
    scripture: [
      ['2 Corinthians 4:6', 'God has shone in our hearts the light of the knowledge of His glory.'],
      ['Psalm 119:18', '"Open my eyes, that I may see wonderful things out of your law."'],
      ['Luke 24:45', 'The risen Christ opened their minds to understand the Scriptures.'],
      ['James 1:22', 'Be doers of the word, and not only hearers.'],
    ],
    saint: 'It is part of the Liturgy that bears the name of St. John Chrysostom, who urged every Christian to read the Bible at home every day.',
    how: 'Say it before your daily reading in this Study Bible. Read slowly, then ask: what is God asking me to do today?',
  },
  {
    id: 'i-believe', title: 'Prayer Before Holy Communion', cats: ['growth'], kind: T,
    text: 'I believe, O Lord, and I confess that you are truly the Christ, the Son of the living God, who came into the world to save sinners, of whom I am first. I believe also that this is truly your most pure Body, and that this is truly your own precious Blood. Therefore I pray you: have mercy on me and forgive my transgressions, willing and unwilling, in word and in deed, in knowledge and in ignorance. And make me worthy to share without condemnation in your most pure Mysteries, for the forgiveness of sins and for life everlasting. Amen.',
    origin: 'This prayer is said by the whole church just before Communion at every Divine Liturgy, and it ends the longer prayers that Orthodox Christians read at home the night before and the morning of Communion. It is traditionally given to St. John Chrysostom.',
    scripture: [
      ['Matthew 16:16', 'Peter: "You are the Christ, the Son of the living God."'],
      ['1 Timothy 1:15', 'Christ came into the world to save sinners, "of whom I am chief".'],
      ['Matthew 26:26–28', '"This is my body... This is my blood."'],
      ['1 Corinthians 11:27–29', 'Examine yourself before you eat the bread and drink the cup.'],
    ],
    saint: 'St. John Chrysostom, to whom it is traditionally given.',
    how: 'Prepare for Communion as your priest directs: usually by fasting, confession, and reading the prayers before Communion. Say this prayer with the church in the Liturgy, then come forward with arms crossed over your chest.',
  },

  // ---- Evening & Sleep ---------------------------------------------------------------------
  {
    id: 'ioannikios', title: 'The Prayer of St. Ioannikios', cats: ['evening'], kind: T,
    text: 'My hope is the Father, my refuge is the Son, my shelter is the Holy Spirit: O Holy Trinity, glory to you.',
    origin: 'St. Ioannikios the Great (754–846) was a soldier in the Byzantine army who left it to become a hermit on Mount Olympus in Bithynia, where he lived in prayer for many years and was known as a wonderworker and defender of the holy icons. This one-line prayer of his is said in the evening prayers and at Compline.',
    scripture: [
      ['Matthew 28:19', 'In the name of the Father, and of the Son, and of the Holy Spirit.'],
      ['Psalm 91:2', '"He is my refuge and my fortress."'],
      ['Romans 15:13', 'The God of hope fills you with joy and peace in the power of the Holy Spirit.'],
    ],
    saint: 'St. Ioannikios the Great, whose feast is November 4.',
    how: 'Say it as you lie down, or several times as you fall asleep. Children can learn it easily.',
  },
  {
    id: 'into-your-hand', title: 'Into Your Hand I Commend My Spirit', cats: ['evening', 'scripture'], kind: S, ref: 'Psalm 31:5', web: ['Psalms', 31, 5, 5],
    text: 'Into your hand I commend my spirit. You redeem me, Yahweh, God of truth.',
    origin: 'David\'s words of trust in danger. Christ said them from the Cross as He died (Luke 23:46), and the first martyr, St. Stephen, prayed in the same way as he was stoned (Acts 7:59). The evening prayers of the Church end with them, because each sleep is a small picture of death.',
    scripture: [
      ['Luke 23:46', '"Father, into your hands I commit my spirit!"'],
      ['Acts 7:59', 'Stephen: "Lord Jesus, receive my spirit!"'],
      ['Psalm 4:8', '"In peace I will both lay myself down and sleep."'],
    ],
    saint: 'St. Stephen the First Martyr, who died with this prayer.',
    how: 'Make it the last prayer before sleep. Give God the day just past, the people you love, and your life.',
  },
  {
    id: 'macarius-evening', title: 'Evening Prayer of St. Macarius the Great', cats: ['evening'], kind: T,
    text: 'O eternal God and King of all creation, who have brought me safely to this hour: forgive me the sins I have done this day in deed, word and thought, and cleanse, O Lord, my lowly soul from every stain of flesh and spirit. Grant me, O Lord, to pass through the sleep of this night in peace, so that, rising from my bed, I may please your most holy name all the days of my life, and overcome the enemies, seen and unseen, that fight against me. Deliver me, O Lord, from the vain thoughts that defile me, and from evil desires. For yours is the Kingdom and the power and the glory, of the Father and of the Son and of the Holy Spirit, now and ever and unto ages of ages. Amen.',
    origin: 'This is one of the evening prayers given to St. Macarius the Great (about 300–391), one of the founders of monastic life in the desert of Scetis in Egypt. It is part of the Prayers Before Sleep said in Orthodox homes every night.',
    scripture: [
      ['Psalm 4:4', '"Search your own heart on your bed, and be still."'],
      ['2 Corinthians 7:1', 'Let us cleanse ourselves from all defilement of flesh and spirit.'],
      ['Ephesians 6:12', 'Our struggle is against spiritual forces of evil.'],
    ],
    saint: 'St. Macarius the Great of Egypt, whose feast is January 19.',
    how: 'Say it in your evening prayers, after looking back over the day. Name to God, silently, the sins you remember.',
  },
  {
    id: 'examen', title: 'A Look Back Over the Day', cats: ['evening', 'repent'], kind: W,
    text: 'Lord Jesus Christ, I thank you for this day: for life and breath, for food and shelter, for the people I met, and for every good thing you gave me. (Pause, and remember them.)\nShow me where I have sinned today, in thought, word or deed; where I was proud, angry, unkind or untruthful; and the good I could have done and did not. (Pause, and remember.)\nForgive me, Lord, and heal what I have harmed. Help me to make it right tomorrow with anyone I have hurt.\nI forgive all who have wronged me today. (Name them.)\nInto your hands I give this night, my family and all I love. Guard us while we sleep, and wake us to praise you. Amen.',
    origin: 'Written for AbrahamsTree, on the pattern the Desert Fathers taught: each evening, look back over the day, give thanks, and repent of what went wrong before you sleep. It prepares the heart for confession.',
    scripture: [
      ['Psalm 4:4', '"Search your own heart on your bed, and be still."'],
      ['Lamentations 3:40', '"Let us search and try our ways, and turn again to Yahweh."'],
      ['Ephesians 4:26', 'Don\'t let the sun go down on your anger.'],
      ['Matthew 5:23–24', 'Be reconciled to your brother.'],
    ],
    saint: 'Abba Dorotheos of Gaza (500s), who taught his monks to examine themselves every day, asking how they had spent it.',
    how: 'Take two or three minutes at the end of the evening prayers. Keep it honest and short. Write down anything you want to bring to confession.',
  },
];

export const KINDS = {
  traditional: { label: 'Traditional', source: 'A traditional prayer of the Orthodox Church. English wording by AbrahamsTree.' },
  scripture: { label: 'Scripture', source: 'World English Bible (public domain).' },
  written: { label: 'Written for AbrahamsTree', source: 'Written for AbrahamsTree from the Scripture listed.' },
};

export const categoryById = (id) => CATEGORIES.find((c) => c.id === id);
export const prayerById = (id) => LIBRARY.find((p) => p.id === id);
/** The prayers in a category, in library order. */
export const prayersIn = (cat) => LIBRARY.filter((p) => p.cats.includes(cat));
/** The category a prayer is printed under in the book: its first one. */
export const homeOf = (p) => p.cats[0];

/** Prayers whose title, text, notes or Scripture match every word of the query, best (title) matches first. */
export function searchLibrary(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const hay = (p) => [p.title, p.text, p.origin, p.saint, p.how, p.ref ?? '', ...p.scripture.flat()].join(' ').toLowerCase();
  return LIBRARY.filter((p) => words.every((w) => hay(p).includes(w)))
    .sort((a, b) => Number(words.every((w) => b.title.toLowerCase().includes(w))) - Number(words.every((w) => a.title.toLowerCase().includes(w))));
}
