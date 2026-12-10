export type WebProject = {
  name: string;
  domain: string;
  url?: string;
  status: "live" | "in-development";
  image?: { url: string; alt: string };
};

export const webProjects: WebProject[] = [
  {
    name: "Qeero",
    domain: "qeero.fr",
    url: "https://www.qeero.fr",
    status: "live",
    image: { url: "/web/qeero-home.webp", alt: "Qeero website homepage with the headline “Votre expert en communication visuelle.”" },
  },
  {
    name: "NAT Entertainment",
    domain: "natentertainment.org",
    url: "https://natentertainment.org",
    status: "live",
    image: { url: "/web/natentertainment.webp", alt: "NAT Entertainment website homepage with the headline “Life deserves a better scene.”" },
  },
  {
    name: "Bren Store",
    domain: "brenstore-pxzh.vercel.app",
    url: "https://brenstore-pxzh.vercel.app/",
    status: "in-development",
    image: { url: "/web/brenstore.webp", alt: "Bren Store online shop homepage, currently in development" },
  },
  {
    name: "Shega Events",
    domain: "Website coming soon",
    status: "in-development",
    image: { url: "/web/shega-events.webp", alt: "Shega Events website concept with a full-screen event photograph and navigation" },
  },
];
