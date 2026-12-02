// Verses for the verse of the day on Home, word for word from the World English Bible (public domain).
// Each is [book as the WEB names it, chapter, first verse, last verse, label]; the text is checked against the WEB by a test.
export const VERSES = [
  ["Psalms", 119, 105, 105, "Psalm 119:105", "Your word is a lamp to my feet, and a light for my path."],
  ["John", 3, 16, 16, "John 3:16", "For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life."],
  ["Psalms", 23, 1, 1, "Psalm 23:1", "Yahweh is my shepherd: I shall lack nothing."],
  ["Proverbs", 3, 5, 6, "Proverbs 3:5–6", "Trust in Yahweh with all your heart, and don’t lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight."],
  ["Isaiah", 40, 31, 31, "Isaiah 40:31", "But those who wait for Yahweh will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint."],
  ["Matthew", 11, 28, 28, "Matthew 11:28", "“Come to me, all you who labor and are heavily burdened, and I will give you rest."],
  ["Philippians", 4, 13, 13, "Philippians 4:13", "I can do all things through Christ, who strengthens me."],
  ["Romans", 8, 28, 28, "Romans 8:28", "We know that all things work together for good for those who love God, to those who are called according to his purpose."],
  ["Joshua", 1, 9, 9, "Joshua 1:9", "Haven’t I commanded you? Be strong and courageous. Don’t be afraid. Don’t be dismayed, for Yahweh your God is with you wherever you go.”"],
  ["Psalms", 37, 5, 6, "Psalm 37:5–6", "Commit your way to Yahweh. Trust also in him, and he will do this: he will make your righteousness go out as the light, and your justice as the noon day sun."],
  ["Psalms", 46, 1, 1, "Psalm 46:1", "God is our refuge and strength, a very present help in trouble."],
  ["Matthew", 6, 33, 33, "Matthew 6:33", "But seek first God’s Kingdom, and his righteousness; and all these things will be given to you as well."],
  ["2 Corinthians", 5, 17, 17, "2 Corinthians 5:17", "Therefore if anyone is in Christ, he is a new creation. The old things have passed away. Behold, all things have become new."],
  ["Lamentations", 3, 22, 23, "Lamentations 3:22–23", "It is because of Yahweh’s loving kindnesses that we are not consumed, because his compassion doesn’t fail. They are new every morning. Great is your faithfulness."],
  ["Psalms", 51, 10, 10, "Psalm 51:10", "Create in me a clean heart, O God. Renew a right spirit within me."],
  ["John", 14, 6, 6, "John 14:6", "Jesus said to him, “I am the way, the truth, and the life. No one comes to the Father, except through me."],
  ["Galatians", 5, 22, 23, "Galatians 5:22–23", "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. Against such things there is no law."],
  ["Micah", 6, 8, 8, "Micah 6:8", "He has shown you, O man, what is good. What does Yahweh require of you, but to act justly, to love mercy, and to walk humbly with your God?"],
  ["1 John", 4, 19, 19, "1 John 4:19", "We love him, because he first loved us."],
  ["Hebrews", 11, 1, 1, "Hebrews 11:1", "Now faith is assurance of things hoped for, proof of things not seen."],
  ["Psalms", 27, 1, 1, "Psalm 27:1", "Yahweh is my light and my salvation. Whom shall I fear? Yahweh is the strength of my life. Of whom shall I be afraid?"],
  ["Romans", 12, 2, 2, "Romans 12:2", "Don’t be conformed to this world, but be transformed by the renewing of your mind, so that you may prove what is the good, well-pleasing, and perfect will of God."],
  ["Matthew", 5, 8, 8, "Matthew 5:8", "Blessed are the pure in heart, for they shall see God."],
  ["Isaiah", 41, 10, 10, "Isaiah 41:10", "Don’t you be afraid, for I am with you. Don’t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness."],
  ["John", 1, 5, 5, "John 1:5", "The light shines in the darkness, and the darkness hasn’t overcome it."],
  ["1 Corinthians", 13, 13, 13, "1 Corinthians 13:13", "But now faith, hope, and love remain—these three. The greatest of these is love."],
  ["Psalms", 34, 8, 8, "Psalm 34:8", "Oh taste and see that Yahweh is good. Blessed is the man who takes refuge in him."],
  ["Ephesians", 2, 8, 9, "Ephesians 2:8–9", "for by grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, that no one would boast."],
  ["James", 1, 5, 5, "James 1:5", "But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach; and it will be given to him."],
  ["Wisdom", 3, 1, 1, "Wisdom of Solomon 3:1", "But the souls of the righteous are in the hand of God, And no torment will touch them."],
  ["John", 15, 5, 5, "John 15:5", "I am the vine. You are the branches. He who remains in me, and I in him, the same bears much fruit, for apart from me you can do nothing."],
];

/** Shown text: the WEB words, with a quotation mark that opens or closes outside the verse taken away. */
export const verseText = (t) => {
  let s = t;
  if (s.startsWith('\u201c') && (s.match(/\u201d/g) || []).length < (s.match(/\u201c/g) || []).length) s = s.slice(1);
  if (s.endsWith('\u201d') && (s.match(/\u201c/g) || []).length < (s.match(/\u201d/g) || []).length) s = s.slice(0, -1);
  if ((s.match(/\u201c/g) || []).length > (s.match(/\u201d/g) || []).length) s += '\u201d';
  return s;
};

/** The verse for a day ('YYYY-MM-DD'): one for each day of the month. */
export const verseFor = (date) => VERSES[(+date.slice(8, 10) - 1) % VERSES.length];
