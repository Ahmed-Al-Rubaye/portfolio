export const projects = [
  { key: "calandra", name: "Calandra", image: undefined, tools: [".NET 10", "PostgreSQL", "EF Core", "Docker", "React", "TailwindCSS"], repoUrl: undefined, demoUrl: "https://demo.calandra.be" },
  { key: "myGameList", name: "MyGameList", image: "/mygamelist.png", tools: [".NET 10", "SQLite", "Dapper", "Caddy", "Blazor", "TailwindCSS"], repoUrl: "https://github.com/Ahmed-Al-Rubaye/MyGameList", demoUrl: "https://mygamelist.ahmed-alrubaye06.org" },
  { key: "portfolio", name: "Portfolio", image: undefined, tools: ["Caddy", "React", "TailwindCSS"], repoUrl: "https://github.com/Ahmed-Al-Rubaye/portfolio", demoUrl: undefined },
] as const;

export type Project = (typeof projects)[number];
export type ProjectKey = Project["key"];
