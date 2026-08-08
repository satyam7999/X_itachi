export interface Technique {
  id: string;
  number: string;
  name: string;
  japanese: string;
  description: string;
  image: string;
  color: string;
}

export const techniques: Technique[] = [
  {
    id: "tsukuyomi",
    number: "01",
    name: "TSUKUYOMI",
    japanese: "月読",
    description:
      "A powerful genjutsu that traps the target in an illusory world. Time is distorted — what feels like days passes in mere seconds.",
    image: "/images/tsukuyomi.png",
    color: "#3d0a0a",
  },
  {
    id: "amaterasu",
    number: "02",
    name: "AMATERASU",
    japanese: "天照",
    description:
      "Black flames that never extinguish. They burn at the focal point of the Mangekyō's vision — inescapable, eternal.",
    image: "/images/amaterasu.png",
    color: "#1a0505",
  },
  {
    id: "susanoo",
    number: "03",
    name: "SUSANOO",
    japanese: "須佐能乎",
    description:
      "The ultimate defense and offense — a colossal warrior formed from the user's chakra, manifesting the pinnacle of the Mangekyō.",
    image: "/images/susanoo.png",
    color: "#2a0808",
  },
  {
    id: "izanami",
    number: "04",
    name: "IZANAMI",
    japanese: "伊邪那美",
    description:
      "A genjutsu that creates an infinite loop of sensory experiences. The target is trapped until they accept their destiny.",
    image: "/images/mangekyo.png",
    color: "#1f0a0a",
  },
  {
    id: "izanagi",
    number: "05",
    name: "IZANAGI",
    japanese: "伊邪那岐",
    description:
      "The forbidden kinjutsu that blurs the line between reality and illusion — at the cost of one's own eye.",
    image: "/images/sharingan-hero.png",
    color: "#150505",
  },
];
