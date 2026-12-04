// One verse for each day of Advent, in order from the First Sunday.
// Text: Douay-Rheims (public domain), the classic Catholic English Bible.
// Book names use modern spelling; Psalm numbering is Douay (one lower than most modern Bibles).

export const VERSES = [
  { ref: "Isaiah 2:5", text: "O house of Jacob, come ye, and let us walk in the light of the Lord." },
  { ref: "Isaiah 40:3", text: "The voice of one crying in the desert: Prepare ye the way of the Lord, make straight in the wilderness the paths of our God." },
  { ref: "Isaiah 7:14", text: "Therefore the Lord himself shall give you a sign. Behold a virgin shall conceive, and bear a son, and his name shall be called Emmanuel." },
  { ref: "Isaiah 9:2", text: "The people that walked in darkness, have seen a great light: to them that dwelt in the region of the shadow of death, light is risen." },
  { ref: "Isaiah 11:1–2", text: "And there shall come forth a rod out of the root of Jesse, and a flower shall rise up out of his root. And the spirit of the Lord shall rest upon him: the spirit of wisdom, and of understanding, the spirit of counsel, and of fortitude, the spirit of knowledge, and of godliness." },
  { ref: "Isaiah 40:31", text: "But they that hope in the Lord shall renew their strength, they shall take wings as eagles, they shall run and not be weary, they shall walk and not faint." },
  { ref: "Isaiah 35:4", text: "Say to the fainthearted: Take courage, and fear not: behold your God will bring the revenge of recompense: God himself will come and will save you." },
  { ref: "Isaiah 45:8", text: "Drop down dew, ye heavens, from above, and let the clouds rain the just: let the earth be opened, and bud forth a saviour." },
  { ref: "Isaiah 52:7", text: "How beautiful upon the mountains are the feet of him that bringeth good tidings, and that preacheth peace." },
  { ref: "Luke 1:28", text: "And the angel being come in, said unto her: Hail, full of grace, the Lord is with thee: blessed art thou among women." },
  { ref: "Micah 5:2", text: "And thou, Bethlehem Ephrata, art a little one among the thousands of Juda: out of thee shall he come forth unto me that is to be the ruler in Israel, and his going forth is from the beginning, from the days of eternity." },
  { ref: "Psalm 24:1–2", text: "To thee, O Lord, have I lifted up my soul. In thee, O my God, I put my trust; let me not be ashamed." },
  { ref: "Romans 13:12", text: "The night is passed, and the day is at hand. Let us therefore cast off the works of darkness, and put on the armour of light." },
  { ref: "Revelation 12:1", text: "And a great sign appeared in heaven: A woman clothed with the sun, and the moon under her feet, and on her head a crown of twelve stars." },
  { ref: "Philippians 4:4–5", text: "Rejoice in the Lord always; again, I say, rejoice. Let your modesty be known to all men. The Lord is nigh." },
  { ref: "Zephaniah 3:14", text: "Give praise, O daughter of Sion: shout, O Israel: be glad, and rejoice with all thy heart, O daughter of Jerusalem." },
  { ref: "James 5:8", text: "Be you therefore also patient, and strengthen your hearts: for the coming of the Lord is at hand." },
  { ref: "Isaiah 60:1", text: "Arise, be enlightened, O Jerusalem: for thy light is come, and the glory of the Lord is risen upon thee." },
  { ref: "Luke 1:37", text: "Because no word shall be impossible with God." },
  { ref: "Matthew 1:20–21", text: "Joseph, son of David, fear not to take unto thee Mary thy wife, for that which is conceived in her, is of the Holy Ghost. And she shall bring forth a son: and thou shalt call his name JESUS. For he shall save his people from their sins." },
  { ref: "Luke 1:38", text: "And Mary said: Behold the handmaid of the Lord; be it done to me according to thy word." },
  { ref: "Isaiah 9:6", text: "For a child is born to us, and a son is given to us, and the government is upon his shoulder: and his name shall be called, Wonderful, Counsellor, God the Mighty, the Father of the world to come, and the Prince of Peace." },
  { ref: "Luke 1:46–47", text: "My soul doth magnify the Lord. And my spirit hath rejoiced in God my Saviour." },
  { ref: "John 1:5", text: "And the light shineth in darkness, and the darkness did not comprehend it." },
  { ref: "Luke 1:78–79", text: "Through the bowels of the mercy of our God, in which the Orient from on high hath visited us: to enlighten them that sit in darkness, and in the shadow of death: to direct our feet into the way of peace." },
  { ref: "Luke 2:10–11", text: "Fear not; for, behold, I bring you good tidings of great joy, that shall be to all the people: for, this day, is born to you a Saviour, who is Christ the Lord, in the city of David." },
];

// Some years Advent is 22–28 days; pick by index and wrap safely.
export const verseFor = (i, total) => {
  // Always end on the Christmas Eve verse; fill earlier days in order.
  if (i === total - 1) return VERSES[VERSES.length - 1];
  return VERSES[Math.min(i, VERSES.length - 2)];
};
