import { productSlugs, routing, workSlugs } from "../src/i18n/routing";

type Localized = string | { en: string; fr: string };

/** Every page of the site, as [english, french] URL pairs. */
export function localizedPairs(): [string, string][] {
  const pairs: [string, string][] = [];
  for (const [key, value] of Object.entries(routing.pathnames) as [
    string,
    Localized,
  ][]) {
    // Articles are listed as static localized pathnames of their own.
    if (key === "/insights/[slug]") continue;
    const en = typeof value === "string" ? value : value.en;
    const fr = typeof value === "string" ? value : value.fr;
    const slugs = key.startsWith("/work/")
      ? workSlugs
      : key.includes("[slug]")
        ? productSlugs
        : [null];
    for (const slug of slugs) {
      const fill = (path: string) =>
        slug ? path.replace("[slug]", slug) : path;
      pairs.push([fill(en), fill(fr) === "/" ? "/fr" : `/fr${fill(fr)}`]);
    }
  }
  return pairs;
}

/** Every page, both languages, flattened. */
export function localizedPaths() {
  return localizedPairs().flat();
}
