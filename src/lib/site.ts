// Single source of truth for brand identity. Swap name/domain here when Tahir finalises the brand.
export const site = {
  name: "Space",
  shortName: "Space",
  tagline: "Explore the Universe. Understand Your Place in It.",
  description: "A premium independent space publication: planets, missions, telescopes, astronauts, black holes, stars, galaxies and the science of the universe, explained clearly with real facts and working tools.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://space-explorer-infothetahirabbas-2598s-projects.vercel.app",
  locale: "en_US",
};
export const abs = (path: string) => site.url.replace(/\/$/, "") + path;
