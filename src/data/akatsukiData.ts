export interface AkatsukiMember {
  id: string;
  number: string;
  name: string;
  kanji: string;
  ringKanji: string;
  ringFinger: string;
  role: string;
  description: string;
  image: string;
  color: string;
}

export const akatsukiMembers: AkatsukiMember[] = [
  {
    id: "itachi",
    number: "01",
    name: "ITACHI UCHIHA",
    kanji: "うちはイタチ",
    ringKanji: "朱",
    ringFinger: "Right Ring",
    role: "ROGUE SHINOBI OF KONOHA",
    description:
      "Slaughtered the Uchiha clan in a single night to prevent civil war, accepting eternal villainy to preserve peace and safeguard his brother.",
    image: "/anime/akatsuki/itachi.png",
    color: "#8B0000",
  },
  {
    id: "pain",
    number: "02",
    name: "PAIN / NAGATO",
    kanji: "ペイン",
    ringKanji: "零",
    ringFinger: "Right Thumb",
    role: "LEADER OF AKATSUKI",
    description:
      "Wielder of the Rinnegan who sought world peace through suffering, believing that shared pain is the only path to true human empathy.",
    image: "/anime/akatsuki/pain.png",
    color: "#3D0A0A",
  },
  {
    id: "kisame",
    number: "03",
    name: "KISAME HOSHIGAKI",
    kanji: "干柿鬼鮫",
    ringKanji: "南",
    ringFinger: "Left Ring",
    role: "MONSTER OF THE MIST",
    description:
      "Partner of Itachi. Known as the Tailless Tailed Beast due to his vast chakra reserves and sentient broadsword Samehada.",
    image: "/anime/akatsuki/kisame.png",
    color: "#0A1F3D",
  },
  {
    id: "deidara",
    number: "04",
    name: "DEIDARA",
    kanji: "デイダラ",
    ringKanji: "青",
    ringFinger: "Right Index",
    role: "EXPLOSIVE ARTIST",
    description:
      "Rogue ninja from Iwagakure who created explosive clay art, declaring that true art is an fleeting, momentary explosion.",
    image: "/anime/akatsuki/deidara.png",
    color: "#3D2B0A",
  },
  {
    id: "sasori",
    number: "05",
    name: "SASORI OF THE RED SAND",
    kanji: "サソリ",
    ringKanji: "玉",
    ringFinger: "Left Thumb",
    role: "MASTER PUPPETEER",
    description:
      "Pioneer of human puppets who turned his own body into an immortal mechanical vessel, viewing art as everlasting beauty.",
    image: "/anime/akatsuki/sasori.png",
    color: "#2D0A0A",
  },
  {
    id: "konan",
    number: "06",
    name: "KONAN",
    kanji: "小南",
    ringKanji: "白",
    ringFinger: "Right Middle",
    role: "GOD'S ANGEL",
    description:
      "Founding member of Akatsuki who converted her chakra into millions of weaponized paper origami sheets, guarding the rain village.",
    image: "/anime/akatsuki/konan.png",
    color: "#1F0A2A",
  },
  {
    id: "obito",
    number: "07",
    name: "OBITO UCHIHA / TOBI",
    kanji: "うちはオビト",
    ringKanji: "玉",
    ringFinger: "Left Thumb",
    role: "THE ARCHITECT OF THE SHADOWS",
    description:
      "Operated in the shadows as Tobi and Madara, launching the Fourth Shinobi World War to execute the Infinite Tsukuyomi project.",
    image: "/anime/akatsuki/obito.png",
    color: "#240006",
  },
];
