export interface ContactLink {
  label: string;
  value: string;
  href: string;
  type: "email" | "github" | "linkedin" | "location";
}

export const contactData = {
  email: "marcandrie.pabello@gmail.com",
  github: "https://github.com/MarcAndrie",
  linkedin: "https://linkedin.com/in/marc-andrie-pabello",
  location: "Dasmariñas, Cavite, Philippines",
  cta: "Let's Build Something.",
  subtext: "Interested in enterprise workflows, software engineering roles, or collaboration? Let's connect. I'm always looking to build clean solutions to practical problems.",
  links: [
    {
      label: "Email",
      value: "marcandrie.pabello@gmail.com",
      href: "mailto:marcandrie.pabello@gmail.com",
      type: "email",
    },
    {
      label: "GitHub",
      value: "github.com/MarcAndrie",
      href: "https://github.com/MarcAndrie",
      type: "github",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/marcandriepabello",
      href: "https://www.linkedin.com/in/marc-andrie-pabello/",
      type: "linkedin",
    },
    {
      label: "Location",
      value: "Dasmariñas, Cavite",
      href: "https://maps.google.com/?q=Dasmariñas,+Cavite,+Philippines",
      type: "location",
    },
  ] as ContactLink[],
};
