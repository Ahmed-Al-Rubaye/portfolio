export const projects = [
  { key: "calandra", name: "Calandra", image: "/calandra.png", tools: [".NET 10", "PostgreSQL", "EF Core", "Docker", "React", "TailwindCSS"], repoUrl: undefined, demoUrl: "https://calandra.be", details: { started: "2024", status: "inUse" } },
  { key: "myGameList", name: "MyGameList", image: "/mygamelist.png", tools: [".NET 10", "SQLite", "Dapper", "Caddy", "Blazor", "TailwindCSS"], repoUrl: "https://github.com/Ahmed-Al-Rubaye/MyGameList", demoUrl: "https://mygamelist.ahmed-alrubaye06.org", details: { started: "2026", status: "inUse" } },
  { key: "portfolio", name: "Portfolio", image: "/portfolio.png", tools: ["Caddy", "React", "TailwindCSS"], repoUrl: "https://github.com/Ahmed-Al-Rubaye/portfolio", demoUrl: "https://portfolio.ahmed-alrubaye06.org", details: { started: "2026", status: "live" } },
] as const;

export type Project = (typeof projects)[number];
export type ProjectKey = Project["key"];
