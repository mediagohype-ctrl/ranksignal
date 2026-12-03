import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, bookCallHref } from "@/lib/brand";
import { JsonLd, Section } from "@/components/marketing/ui";
import { FreeCheckTool, HideWhenFreeCheckResult } from "@/components/marketing/free-check-tool";
import { QaSection, SourcesList, type Qa } from "@/components/marketing/answers";
import { staticPageMetadata } from "@/lib/seo/metadata";
import { PAGE_SEO } from "@/lib/seo/pages";
import { breadcrumbLd, faqLdFromQa, webPageLd } from "@/lib/seo/schema";
import { PageByline } from "@/components/marketing/page-byline";

// Same checker as /free-check, with WordPress-specific help for Yoast and Rank Math (SEO sheet, 3 Dec 2026). The tool
// calls the API in place and never changes the address, so there are no ?url= copies of this page to keep out of Google.
const PATH = "/tools/wordpress-seo-checker" as const;
const DESCRIPTION = PAGE_SEO[PATH].description;

export const metadata: Metadata = staticPageMetadata(PATH, {
  keywords: ["WordPress SEO checker free", "WordPress SEO checker", "WordPress SEO audit", "Yoast vs Rank Math"],
});

const PROSE =
  "mx-auto max-w-3xl text-body leading-relaxed text-fg-soft [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-4 [&_a:hover]:underline";

export default function WordpressSeoCheckerPage() {
  const base = BRAND.appUrl.replace(/\/$/, "");
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "WordPress SEO checker",
            url: `${base}${PATH}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any",
            description: DESCRIPTION,
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
            provider: { "@type": "Organization", name: BRAND.name, url: BRAND.appUrl },
          },
          faqLdFromQa(FAQ),
          webPageLd(PATH, { base }),
          breadcrumbLd([{ name: "Free tools", path: "/tools" }, { name: "WordPress SEO checker", path: PATH }], base),
        ]}
      />
      <section aria-labelledby="wp-title" className="relative overflow-hidden">
        <div className="container-marketing pb-6 pt-8 text-center sm:pb-8 sm:pt-14">
          <h1 id="wp-title" className="mk-label text-primary">
            Free WordPress SEO checker
          </h1>
          <p className="mx-auto mt-3 max-w-[22ch] text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-fg sm:text-[2.75rem]">
            Is your WordPress site ready for Google and AI?
          </p>
          <p className="mx-auto mt-3 max-w-[36rem] text-[1.0625rem] text-fg-soft">
            A WordPress SEO checker scans your site for title, speed, schema and AI visibility issues, and shows the fix in Yoast or
            Rank Math. Enter your website address to start.
          </p>
          <div className="mt-3 flex justify-center">
            <PageByline path={PATH} tone="light" />
          </div>
        </div>
      </section>
      <section id="wp-tool" aria-label="Check your WordPress site" className="scroll-mt-24 pb-12 sm:pb-16">
        <div className="container-marketing">
          <FreeCheckTool bookHref={bookCallHref()} />
        </div>
      </section>

      <HideWhenFreeCheckResult>
        <Section labelledBy="wp-fix" tone="surface">
          <div className={PROSE}>
            <h2 id="wp-fix" className="text-h2 text-fg">
              Where to fix common SEO problems in WordPress
            </h2>

            <h3 className="mt-6 text-h4 text-fg">First: is Google allowed in?</h3>
            <p className="mt-3">
              Open Settings → Reading and check that &quot;Discourage search engines from indexing this site&quot; is not ticked.
              It is often left on after a site is built, and it asks Google to stay away from every page.
            </p>

            <h3 className="mt-8 text-h4 text-fg">Titles and meta descriptions</h3>
            <p className="mt-3">
              WordPress itself has no box for a meta description, so most sites use an SEO plugin. Use one, not two: two SEO plugins
              print two sets of tags.
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-fg">Yoast SEO:</strong> open the page or post and scroll to the Yoast box under the editor
                (or the Yoast icon in the sidebar). Edit the &quot;SEO title&quot; and &quot;Meta description&quot;.
              </li>
              <li>
                <strong className="text-fg">Rank Math:</strong> open the page or post, click the Rank Math icon at the top right,
                then &quot;Edit Snippet&quot; to change the title and description.
              </li>
              <li>Site-wide title patterns live in each plugin&apos;s settings (Search Appearance in Yoast, Titles &amp; Meta in Rank Math).</li>
            </ul>

            <h3 className="mt-8 text-h4 text-fg">Yoast or Rank Math?</h3>
            <p className="mt-3">
              Both do the job well. Yoast is the older and more widely used plugin, with a simpler free version. Rank Math puts more
              features, such as extra schema types, into its free version but has more settings to learn. If one is already set up
              and working, keep it; switching rarely improves rankings by itself.
            </p>

            <h3 className="mt-8 text-h4 text-fg">Speed</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Use a caching plugin, or your host&apos;s built-in caching if it has one.</li>
              <li>Resize and compress images before uploading. A 5 MB phone photo should not sit on your home page.</li>
              <li>Remove plugins and page-builder add-ons you don&apos;t use. Each one can load extra files on every page.</li>
              <li>Cheap shared hosting is often the slowest part. If the server is slow to answer, no plugin can fully fix it.</li>
            </ul>

            <h3 className="mt-8 text-h4 text-fg">Schema (structured data)</h3>
            <p className="mt-3">
              Yoast and Rank Math both add basic schema (Organization or Person, WebSite, Article) automatically. For an FAQ,
              write the questions on the page, make the code with our{" "}
              <Link href="/tools/faq-schema-generator">FAQ schema generator</Link>, then paste it into WordPress with a &quot;Custom
              HTML&quot; block on the same page. Test the result with the <Link href="/tools/schema-checker">schema checker</Link>.
            </p>

            <h3 className="mt-8 text-h4 text-fg">AI crawlers</h3>
            <p className="mt-3">
              Security plugins and firewalls sometimes block AI robots even when robots.txt allows them. Run the{" "}
              <Link href="/tools/ai-crawler-checker">AI crawler checker</Link> to see whether ChatGPT, Perplexity and others can read
              your site.
            </p>
          </div>
        </Section>

        <QaSection id="wp-faq" title="WordPress SEO checker: common questions" items={FAQ}>
          <p className="text-body leading-relaxed text-fg-soft">
            Selling on Shopify? Use the{" "}
            <Link href="/tools/shopify-seo-checker" className="font-medium text-primary underline-offset-4 hover:underline">
              Shopify SEO checker
            </Link>{" "}
            or the general{" "}
            <Link href="/free-check" className="font-medium text-primary underline-offset-4 hover:underline">
              free website SEO checker
            </Link>
            .
          </p>
          <SourcesList
            links={[
              { href: "https://wordpress.org/documentation/article/settings-reading-screen/", label: "WordPress.org: Settings → Reading screen" },
              { href: "https://developer.wordpress.org/advanced-administration/performance/optimization/", label: "WordPress.org: optimization (speed)" },
              { href: "https://rankmath.com/kb/rich-snippets/", label: "Rank Math: schema (rich snippets) guide" },
            ]}
          />
        </QaSection>
      </HideWhenFreeCheckResult>
    </>
  );
}

const FAQ: Qa[] = [
  {
    q: "Yoast or Rank Math: which is better?",
    a: (
      <>
        Neither is clearly better for rankings. Yoast is simpler and more widely used; Rank Math gives more features in its free
        version. Pick one, set it up properly, and don&apos;t run both at once.
      </>
    ),
  },
  {
    q: "How do I speed up a WordPress site?",
    a: (
      <>
        Turn on caching, resize and compress images, remove plugins you don&apos;t use, and choose hosting that answers quickly.
        Run the check above to see your page speed, then test again after each change.
      </>
    ),
  },
  {
    q: "How do I add schema in WordPress?",
    a: (
      <>
        Yoast and Rank Math add basic schema for you. For extra types such as FAQPage, make the code with the{" "}
        <Link href="/tools/faq-schema-generator">FAQ schema generator</Link> and paste it into a Custom HTML block on the same page,
        next to the visible questions and answers.
      </>
    ),
  },
];
