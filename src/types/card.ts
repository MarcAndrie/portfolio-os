export type CardType =
  | "about"
  | "skills"
  | "projects"
  | "certifications"
  | "resume"
  | "github"
  | "contact";

export interface Card {
  id: string;
  section: string;
  title: string;
  type: CardType;
}