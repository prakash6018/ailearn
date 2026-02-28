export const APP_NAME = "AI Journey";
export const APP_DESCRIPTION =
  "From Beginner to Production AI Engineer — an interactive learning platform";

export const NAV_LINKS = [
  { href: "/modules", label: "Modules" },
  { href: "/demos", label: "Demos" },
  { href: "/simulation", label: "Simulation" },
] as const;

export const MODULE_COLORS: Record<string, string> = {
  beginner: "bg-emerald-500",
  "machine-learning": "bg-blue-500",
  "deep-learning": "bg-purple-500",
  nlp: "bg-orange-500",
  "computer-vision": "bg-pink-500",
  "recommendation-systems": "bg-yellow-500",
  llms: "bg-red-500",
  "data-engineering": "bg-cyan-500",
  mlops: "bg-indigo-500",
  "production-ai": "bg-teal-500",
};

export const MODULE_ICONS: Record<string, string> = {
  beginner: "GraduationCap",
  "machine-learning": "Brain",
  "deep-learning": "Layers",
  nlp: "MessageSquare",
  "computer-vision": "Eye",
  "recommendation-systems": "Star",
  llms: "Sparkles",
  "data-engineering": "Database",
  mlops: "Settings",
  "production-ai": "Rocket",
};
