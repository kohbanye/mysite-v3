export const aboutContent = {
  hero: {
    title: "About",
    subtitle: "Background, interests, and what I care about when building.",
  },
  bio: {
    title: "Bio",
    paragraphs: [
      "I'm a bioinformatics researcher and a master's student at Institute of Science Tokyo. Alongside my studies, I work part-time as a software developer.",
      "I like writing clean, maintainable code even as an ML researcher (go figure). I'm a sucker for the latest technology, and I love trying new tools and ideas as soon as they show up.",
    ],
  },
  timeline: {
    title: "Timeline",
    items: [
      {
        date: "2020/03",
        title: "Graduated from Funabashi High School.",
      },
      {
        date: "2020/04",
        title: "Enrolled at Tokyo Institute of Technology (B.Eng.).",
      },
      {
        date: "2022/10-2023/03",
        title: "Image Generation Engineer at VoicePing Inc.",
      },
      {
        date: "2024/03",
        title: "Graduated from Tokyo Institute of Technology (B.Eng.).",
      },
      {
        date: "2024/04",
        title: "Enrolled at Tokyo Institute of Technology (M.Eng.).",
      },
      {
        date: "2024/12",
        title:
          'Published the paper "NPGPT: natural product-like compound generation with GPT-based chemical language models".',
      },
      {
        date: "2024/04-Present",
        title: "Software Engineer at neoAI Inc.",
      },
      {
        date: "Present",
        title: "Currently enrolled at Institute of Science Tokyo.",
      },
    ],
  },
  research: {
    title: "Research Interests",
    interests: [
      "Cheminformatics, including molecular representation learning and molecular property prediction.",
      "Applying language models, diffusion models, and GNNs to chemistry and biology.",
      "AI technologies that accelerate (natural product) drug discovery.",
    ],
  },
  engineering: {
    title: "Engineering Focus",
    bullets: [
      "Writing code that's fast, easy to read, and just plain nice.",
      "I care a lot about typing (even in Python!) and testing, so bugs don't sneak in.",
    ],
  },
} as const;
