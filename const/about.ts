export const aboutContent = {
  hero: {
    title: "About",
  },
  bio: {
    title: "Bio",
    paragraphs: [
      "I'm a master's student at Institute of Science Tokyo, studying cheminformatics. Alongside my studies, I work part-time as a software developer.",
      "I like writing clean, maintainable code even as an ML researcher (go figure). I'm a sucker for the latest technology, and I love trying new tools and ideas as soon as they show up.",
    ],
  },
  publications: {
    title: "Publications",
    items: [
      {
        category: "Journals",
        list: [
          "Sakano, K., Furui, K., & Ohue, M. (2025). NPGPT: natural product-like compound generation with GPT-based chemical language models. The Journal of Supercomputing, 81(1).",
          "Furui, K., Sakano, K., & Ohue, M. (2025). Predictive and therapeutic applications of protein language models. Allergology International, 74(4), 534-548.",
        ],
      },
      {
        category: "Conferences",
        list: [
          "Sakano, K., Furui, K., & Ohue, M. (2024). Natural product-like compound generation with chemical language models. In Proceedings of PDPTA’24, Communications in Computer and Information Science, 2256: 153-166.",
        ],
      },
    ],
  },
  timeline: {
    title: "Timeline",
    items: [
      {
        date: "2020/04",
        title: "Enrolled at Tokyo Institute of Technology (B.Eng.).",
      },
      {
        date: "2022/10-2023/03",
        title: "AI Engineer (image generation) at VoicePing Inc.",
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
