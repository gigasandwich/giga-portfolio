export type ProjectType = {
  title: string;
  languages: string[];
  stack: string[]; // Frameworks, libraries, APIs
  themes: string[]; // Business domain / short topic
  description: string;
  demo?: string;
  repo?: string;
  date?: Date; // Initial release date
  experience?: string; // Link to the matching experience entry
};

const githubUserLink = "https://github.com/gigasandwich";

const projects: ProjectType[] = [
  {
    title: "VITA internal app",
    languages: ["C#", "TypeScript"],
    stack: ["ASP.NET", "Next.js", "LangChain JS", "Vertex AI", "PostgreSQL", "Sage 100"],
    themes: ["Professional", "AI", "ERP"],
    description:
      "Internal app digitizing handwritten notebooks and syncing with Sage 100. Built during my internship.",
    experience: "#experience",
    date: new Date("2026-08-03"),
  },
  {
    title: "Study roadmap",
    languages: ["TypeScript"],
    stack: [
      "Next.js", "React", "Tailwind", "Reactflow",
      "Github API", "Google sheets API", "Google Auth", "Github Auth",
    ],
    themes: ["Hobby", "Study", "Job", "Roadmap", "Node", "Graph"],
    description:
      "Webapp roadmap for students' orientation post high-school.",
    repo: `${githubUserLink}/giga-roadmap`,
    demo: "https://roadmap.gigas.app",
    date: new Date("2026-07-01"),
  },
  {
    title: "Portfolio",
    languages: ["TypeScript"],
    stack: ["Angular", "AnalogJS", "Tailwind"],
    themes: ["Hobby", "Frontend", "Portfolio"],
    description:
      "",
    repo: `${githubUserLink}/giga-portfolio`,
    demo: "https://gigalab.tech",
    date: new Date("2026-04-01"),
  },
  {
    title: "Env variables utility",
    languages: ["C++"],
    stack: [],
    themes: ["Hobby", "OS"],
    description:
      "Program to easily modify Environment variables. GUI will be included in the future. Currently supports Windows only.",
    repo: `${githubUserLink}/giga-env`,
    date: new Date("2026-03-01"),
  },
  {
    title: "Http Server",
    languages: ["Java"],
    stack: [],
    themes: ["Hobby", "http", "Socket"],
    description:
      "Own http server from scratch. Using server socket and client socket (with multithreading) to handle http requests and responses.",
    repo: `${githubUserLink}/giga-http-server`,
    date: new Date("2024-12-01"),
  },
  {
    title: "Spring like framework",
    languages: ["Java"],
    stack: [],
    themes: ["Hobby", "Spring"],
    description:
      "A framework that aims to copy the same functionalities of Spring MVC.",
    repo: `${githubUserLink}/gigaspring`,
    demo: `${githubUserLink}/gigaspring-lab`,
    date: new Date("2026-01-01"),
  },
  {
    title: "LeetCode PDF Export",
    languages: ["Python"],
    stack: ["fpdf"],
    themes: ["Hobby", "Export", "GraphQL"],
    description:
      "A small service that queries LeetCode problems data via GraphQL and generates PDF from the fetched data.",
    repo: `${githubUserLink}/giga-leetcode-questions`,
    demo: `${githubUserLink}/giga-leetcode-questions/blob/master/output/leetcode-questions.pdf`,
    date: new Date("2024-09-01"),
  },
  {
    title: "Madagascar House Price Predictor",
    languages: ["Python"],
    stack: ["Pandas"],
    themes: ["Hobby", "AI", "Prediction", "Research"],
    description:
      "A research project training a regression model on locally-sourced housing and terrain data (Madagascar).",
    repo: `${githubUserLink}/giga-house-price-predictor`,
    date: new Date("2025-07-01"),
  },
];

projects.sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));

export default projects;
