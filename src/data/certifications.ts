export interface Certification {
  provider: string;
  focus: string;
  status: "in-progress" | "planned";
}

export const certifications: Certification[] = [
  {
    provider: "Microsoft Learn",
    focus: "Cloud fundamentals and developer tooling",
    status: "in-progress",
  },
  {
    provider: "freeCodeCamp",
    focus: "Full-stack web development practice",
    status: "planned",
  },
  {
    provider: "Cisco",
    focus: "Networking foundations",
    status: "planned",
  },
];
