// "By <author> · Updated <date>" for static pages such as the free tools (E-E-A-T trust signal from the SEO sheet).
// The date is the page's real last content change from src/lib/seo/pages.ts, the same one the sitemap and
// WebPage.dateModified use, so the three never disagree.
import { Byline } from "@/components/marketing/article-parts";
import { DEFAULT_AUTHOR } from "@/lib/authors";
import { PAGE_SEO, type StaticPath } from "@/lib/seo/pages";

export function PageByline({ path, tone = "dark" }: { path: StaticPath; tone?: "dark" | "light" }) {
  return (
    <div
      className={
        tone === "dark"
          ? "text-small text-navy-fg/75 [&_a]:text-navy-fg"
          : "text-small text-muted"
      }
    >
      <Byline author={DEFAULT_AUTHOR} updated={PAGE_SEO[path].updated} />
    </div>
  );
}
