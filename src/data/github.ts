export interface GithubRepo {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  href: string;
}

export interface GithubLanguage {
  name: string;
  percentage: number;
  color: string;
}

export interface GithubCommit {
  repo: string;
  message: string;
  date: string;
}

export const githubData = {
  username: "MarcAndrie",
  profileUrl: "https://github.com/MarcAndrie",
  stats: {
    repositories: 14,
    contributions: 382,
    followers: 12,
    following: 15,
  },
  topLanguages: [
    { name: "C#", percentage: 48, color: "#178600" },
    { name: "TypeScript", percentage: 32, color: "#3178c6" },
    { name: "JavaScript", percentage: 12, color: "#f1e05a" },
    { name: "HTML", percentage: 8, color: "#e34c26" },
  ] as GithubLanguage[],
  repositories: [
    {
      name: "leave-management-system",
      description: "Leave approval workflow and tracking engine for enterprise staff, built with ASP.NET Core and SQL Server.",
      stars: 4,
      forks: 1,
      language: "C#",
      href: "https://github.com/MarcAndrie/leave-management-system",
    },
    {
      name: "room-scheduling-system",
      description: "Algorithmic room allocation and faculty conflict detection system for university scheduling.",
      stars: 3,
      forks: 0,
      language: "C#",
      href: "https://github.com/MarcAndrie/room-scheduling-system",
    },
    {
      name: "portfolio-os",
      description: "Memorable personal operating system-style portfolio built with Next.js, Framer Motion, and Tailwind CSS.",
      stars: 2,
      forks: 0,
      language: "TypeScript",
      href: "https://github.com/MarcAndrie/portfolio-os",
    },
  ] as GithubRepo[],
  recentCommits: [
    {
      repo: "portfolio-os",
      message: "feat: implement resume card and certifications showcase",
      date: "2 days ago",
    },
    {
      repo: "leave-management-system",
      message: "refactor: optimize database constraints on approval tables",
      date: "1 week ago",
    },
    {
      repo: "room-scheduling-system",
      message: "docs: add system architecture diagram to README",
      date: "2 weeks ago",
    },
  ] as GithubCommit[],
};
