import { useState, useEffect } from "react";
import { GitBranch, GitCommit, GitFork, Star } from "lucide-react";
import { githubData, GithubRepo, GithubCommit, GithubLanguage } from "@/data/github";

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="1.6"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const activityLevels = [
  2, 0, 1, 0, 3, 0, 1, 2, 0, 0, 1, 3, 0, 2, 1, 0, 2, 1, 0, 0, 1, 2, 0, 3,
  0, 1, 2, 0, 0, 1, 0, 2, 3, 1, 0, 0, 1, 2, 0, 1, 0, 3, 0, 1, 2, 0, 0, 1,
  1, 2, 0, 3, 0, 1, 2, 0, 0, 1, 3, 0, 2, 1, 0, 2, 1, 0, 0, 1, 2, 0, 3, 0,
  0, 0, 1, 2, 0, 3, 0, 1, 2, 0, 0, 1, 0, 2, 3, 1, 0, 0, 1, 2, 0, 1, 0, 3,
  3, 0, 2, 1, 0, 2, 1, 0, 0, 1, 2, 0, 3, 0, 1, 2, 0, 0, 1, 3, 0, 2, 1, 0,
  0, 1, 0, 2, 3, 1, 0, 0, 1, 2, 0, 1, 0, 3, 0, 1, 2, 0, 0, 1, 0, 2, 3, 1,
  1, 2, 0, 0, 1, 2, 0, 3, 0, 1, 2, 0, 0, 1, 3, 0, 2, 1, 0, 2, 1, 0, 0, 1,
];

const levelColors = [
  "bg-white/[0.03] border-white/5",
  "bg-[#40513B]/35 border-[#40513B]/10",
  "bg-[#40513B]/65 border-[#40513B]/20",
  "bg-[#40513B] border-[#40513B]/40",
];

const LANGUAGE_COLORS: Record<string, string> = {
  "C#": "#178600",
  "TypeScript": "#3178c6",
  "JavaScript": "#f1e05a",
  "HTML": "#e34c26",
  "CSS": "#563d7c",
  "Python": "#3572A5",
  "Go": "#00ADD8",
  "Rust": "#dea584",
  "Ruby": "#701516",
  "Java": "#b07219",
  "C++": "#f34b7d",
  "C": "#555555",
  "Shell": "#89e051",
  "PHP": "#4F5D95",
  "Swift": "#F05138",
  "Kotlin": "#A97BFF",
};

interface LangAccumulator {
  size: number;
  count: number;
}

function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  if (isNaN(diffMs)) return "recently";
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function GithubCard() {
  const [profile, setProfile] = useState({
    username: githubData.username,
    profileUrl: githubData.profileUrl,
    stats: githubData.stats,
  });
  const [repos, setRepos] = useState<GithubRepo[]>(githubData.repositories);
  const [languages, setLanguages] = useState<GithubLanguage[]>(githubData.topLanguages);
  const [commits, setCommits] = useState<GithubCommit[]>(githubData.recentCommits);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchProfile = async () => {
      try {
        const res = await fetch("https://api.github.com/users/MarcAndrie");
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        if (active) {
          setProfile(prev => ({
            ...prev,
            stats: {
              repositories: data.public_repos ?? prev.stats.repositories,
              followers: data.followers ?? prev.stats.followers,
              following: data.following ?? prev.stats.following,
              contributions: prev.stats.contributions,
            }
          }));
          setIsLive(true);
        }
      } catch (e) {
        console.warn("Error fetching GitHub profile, using fallback:", e);
      }
    };

    const fetchRepos = async () => {
      try {
        const res = await fetch("https://api.github.com/users/MarcAndrie/repos?sort=updated&per_page=10");
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error("Expected array of repos");

        if (active) {
          const mappedRepos: GithubRepo[] = data.map((repo: any) => ({
            name: repo.name,
            description: repo.description || "No description provided.",
            stars: repo.stargazers_count ?? 0,
            forks: repo.forks_count ?? 0,
            language: repo.language || "TypeScript",
            href: repo.html_url,
          }));
          // Show top 3 repositories to maintain the layout size constraints
          setRepos(mappedRepos.slice(0, 3));

          // Calculate top languages dynamically
          const langMap: Record<string, LangAccumulator> = {};
          let totalSize = 0;

          data.forEach((repo: any) => {
            if (!repo.language) return;
            const lang = repo.language;
            const size = repo.size || 0;
            if (!langMap[lang]) {
              langMap[lang] = { size: 0, count: 0 };
            }
            langMap[lang].size += size;
            langMap[lang].count += 1;
            totalSize += size;
          });

          const langs: { name: string; value: number }[] = [];
          if (totalSize > 0) {
            Object.entries(langMap).forEach(([name, d]) => {
              langs.push({ name, value: d.size });
            });
          } else {
            let totalCount = 0;
            Object.entries(langMap).forEach(([name, d]) => {
              langs.push({ name, value: d.count });
              totalCount += d.count;
            });
            totalSize = totalCount;
          }

          let calculatedLanguages: GithubLanguage[] = langs
            .map((l) => {
              const percentage = totalSize > 0 ? Math.round((l.value / totalSize) * 100) : 0;
              return {
                name: l.name,
                percentage,
                color: LANGUAGE_COLORS[l.name] || "#858585",
              };
            })
            .filter((l) => l.percentage > 0)
            .sort((a, b) => b.percentage - a.percentage);

          if (calculatedLanguages.length > 0) {
            const sum = calculatedLanguages.reduce((acc, curr) => acc + curr.percentage, 0);
            if (sum !== 100 && sum > 0) {
              calculatedLanguages[0].percentage += (100 - sum);
            }
            setLanguages(calculatedLanguages.slice(0, 4));
          }
          setIsLive(true);
        }
      } catch (e) {
        console.warn("Error fetching GitHub repos, using fallback:", e);
      }
    };

    const fetchEvents = async () => {
      try {
        const res = await fetch("https://api.github.com/users/MarcAndrie/events");
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error("Expected array of events");

        const pushEvents = data.filter((e: any) => e.type === "PushEvent");
        if (pushEvents.length > 0 && active) {
          const mappedCommits: GithubCommit[] = [];
          pushEvents.forEach((event: any) => {
            const repoName = event.repo.name.replace(/^MarcAndrie\//, "");
            const commitsList = event.payload.commits || [];
            commitsList.forEach((c: any) => {
              mappedCommits.push({
                repo: repoName,
                message: c.message || "Pushed updates",
                date: getRelativeTime(event.created_at),
              });
            });
          });
          if (mappedCommits.length > 0) {
            setCommits(mappedCommits.slice(0, 3));
          }
          setIsLive(true);
        }
      } catch (e) {
        console.warn("Error fetching GitHub events, using fallback:", e);
      }
    };

    Promise.allSettled([fetchProfile(), fetchRepos(), fetchEvents()]);

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="grid h-auto md:h-full min-h-0 grid-cols-1 md:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] gap-6 md:gap-8">
      {/* Left Column: Stats & Contribution Map & Top Languages */}
      <div className="flex min-h-0 flex-col gap-6 md:gap-0 justify-between">
        {/* Profile Stats Header */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#40513B]/15 text-[#40513B]">
                <GithubIcon size={20} />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-white">
                  <span>@{profile.username}</span>
                  {isLive ? (
                    <span className="relative flex h-1.5 w-1.5" title="Live API connected">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" title="Offline / cached data fallback" />
                  )}
                </div>
                <a
                  href={profile.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[10px] text-zinc-500 hover:text-[#40513B] transition"
                >
                  github.com/{profile.username}
                </a>
              </div>
            </div>
            <div className="flex gap-4 font-mono text-[10px] text-zinc-400">
              <div>
                <span className="text-white font-bold">{profile.stats.repositories}</span> Repos
              </div>
              <div>
                <span className="text-white font-bold">{profile.stats.followers}</span> Followers
              </div>
            </div>
          </div>

          {/* Activity Graph */}
          <div className="mt-5 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-zinc-400 font-mono text-[10px] uppercase tracking-wider">Contribution Matrix</span>
              <span className="text-zinc-500 font-mono text-[9px]">{profile.stats.contributions} Commits / Year</span>
            </div>
            
            <div className="flex gap-3 items-center">
              <div className="flex flex-col justify-between text-[8px] font-mono text-zinc-600 h-[64px] select-none uppercase tracking-tighter">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              
              <div className="grid grid-flow-col grid-rows-7 gap-[3px] overflow-hidden flex-1 py-1">
                {activityLevels.map((level, idx) => (
                  <div
                    key={idx}
                    className={`h-[7px] w-[7px] rounded-[1px] border ${levelColors[level]}`}
                    title={`Activity level: ${level}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Top Languages */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 mt-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="mb-4 font-mono text-xs tracking-[0.3em] text-[#40513B] uppercase">
              Top Languages
            </div>
            
            {/* Combined Language Bar */}
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/5 border border-white/10 p-[1px]">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                  className="h-full first:rounded-l-full last:rounded-r-full transition-all duration-500"
                  title={`${lang.name}: ${lang.percentage}%`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-2.5 hover:border-zinc-700 transition"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: lang.color }}
                  />
                  <span className="text-xs text-zinc-300 font-medium">{lang.name}</span>
                </div>
                <span className="font-mono text-[10px] text-zinc-500">{lang.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Repositories & Logs */}
      <aside className="flex min-h-0 flex-col gap-6 md:gap-0 justify-between border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
        <div className="flex-1 flex flex-col min-h-0">
          <div className="mb-4 font-mono text-xs tracking-[0.3em] text-[#40513B] uppercase">
            Repositories
          </div>
          
          <div 
            className="space-y-3 md:overflow-y-auto md:flex-1 pr-1 md:min-h-0 scrollbar-thin scrollbar-thumb-white/10"
            onWheel={(e) => e.stopPropagation()}
          >
            {repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.href}
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-[#40513B] hover:bg-white/10"
              >
                <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-200">
                  <GitBranch size={11} className="text-[#40513B]" />
                  <span className="truncate">{repo.name}</span>
                </div>
                <p className="mt-1.5 text-[11px] leading-4 text-zinc-500 line-clamp-2">
                  {repo.description}
                </p>
                <div className="mt-3 flex items-center justify-between text-[9px] font-mono text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
                    {repo.language}
                  </span>
                  <div className="flex gap-2.5">
                    <span className="flex items-center gap-0.5">
                      <Star size={10} />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <GitFork size={10} />
                      {repo.forks}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Commit Log Feed */}
        <div className="border-t border-white/10 pt-4 mt-4 font-mono">
          <div className="mb-2 font-mono text-[9px] tracking-[0.2em] text-[#40513B] uppercase">
            Console Feed / Commits
          </div>
          <div className="rounded-lg bg-black/40 border border-white/5 p-3 text-[10px] space-y-1.5 text-zinc-500 overflow-hidden leading-4">
            {commits.map((commit, idx) => (
              <div key={idx} className="flex gap-2 items-start">
                <GitCommit size={10} className="text-[#40513B] shrink-0 mt-0.5" />
                <div className="truncate">
                  <span className="text-zinc-400">{commit.repo}</span>{" "}
                  <span className="text-zinc-600">--</span>{" "}
                  <span className="text-zinc-300">{commit.message}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
