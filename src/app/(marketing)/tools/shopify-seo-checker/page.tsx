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

// Same checker as /free-check, with Shopify-specific help (SEO sheet, 3 Dec 2026). The tool calls the API in place and
// never changes the address, so there are no ?url= copies of this page to keep out of Google.
const PATH = "/tools/shopify-seo-checker" as const;
const DESCRIPTION = PAGE_SEO[PATH].description;

export const metadata: Metadata = staticPageMetadata(PATH, {
  keywords: ["Shopify SEO checker free", "Shopify SEO checker", "Shopify SEO audit", "Shopify store SEO"],
});

const PROSE =
  "mx-auto max-w-3xl text-body leading-relaxed text-fg-soft [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-4 [&_a:hover]:underline";

export default function ShopifySeoCheckerPage() {
  const base = BRAND.appUrl.replace(/\/$/, "");
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Shopify SEO checker",
            url: `${base}${PATH}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any",
            description: DESCRIPTION,
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
            provider: { "@type": "Organization", name: BRAND.name, url: BRAND.appUrl },
          },
          faqLdFromQa(FAQ),
          webPageLd(PATH, { base }),
          breadcrumbLd([{ name: "Free tools", path: "/tools" }, { name: "Shopify SEO checker", path: PATH }], base),
        ]}
      />
      <section aria-labelledby="shop-title" className="relative overflow-hidden">
        <div className="container-marketing pb-6 pt-8 text-center sm:pb-8 sm:pt-14">
          <h1 id="shop-title" className="mk-label text-primary">
            Free Shopify SEO checker
          </h1>
          <p className="mx-auto mt-3 max-w-[22ch] text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-fg sm:text-[2.75rem]">
            Is your Shopify store ready for Google and AI?
          </p>
          <p className="mx-auto mt-3 max-w-[36rem] text-[1.0625rem] text-fg-soft">
            A Shopify SEO checker scans your store for missing titles, slow pages, duplicate product URLs and schema problems, and shows
            where to fix each one in Shopify. Enter your store address to start.
          </p>
          <div className="mt-3 flex justify-center">
            <PageByline path={PATH} tone="light" />
          </div>
        </div>
      </section>
      <section id="shop-tool" aria-label="Check your Shopify store" className="scroll-mt-24 pb-12 sm:pb-16">
        <div className="container-marketing">
          <FreeCheckTool bookHref={bookCallHref()} />
        </div>
      </section>

      <HideWhenFreeCheckResult>
        <Section labelledBy="shop-fix" tone="surface">
          <div className={PROSE}>
            <h2 id="shop-fix" className="text-h2 text-fg">
              Where to fix common SEO problems in Shopify
            </h2>
            <p className="mt-4">
              Shopify handles a lot of SEO for you: it makes a sitemap at /sitemap.xml, a robots.txt file and canonical tags. Most
              problems the check finds are in the words you write and the apps you add. Here is where to change each one.
            </p>

            <h3 className="mt-8 text-h4 text-fg">Titles and meta descriptions</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-fg">Home page:</strong> in your Shopify admin, open Online Store → Preferences and fill in the
                home page title and meta description.
              </li>
              <li>
                <strong className="text-fg">Products, collections, pages and blog posts:</strong> open the item and scroll to
                &quot;Search engine listing&quot;. Click Edit to set the page title, meta description and URL handle.
              </li>
              <li>
                If you leave these empty, Shopify uses the product name and the first lines of the description. That often gives
                short, repeated titles, so write your own for your top products and collections.
              </li>
            </ul>

            <h3 className="mt-8 text-h4 text-fg">Duplicate product URLs</h3>
            <p className="mt-3">
              A product can open at two addresses: /products/blue-kurta and /collections/kurtas/products/blue-kurta. Shopify adds a
              canonical tag that points to the /products/ address, so Google knows which one is the main page. Many themes still
              link to the longer collection address from collection grids. If your theme does, ask your developer to link to the
              product&apos;s main URL instead, so Google crawls one address per product.
            </p>

            <h3 className="mt-8 text-h4 text-fg">Speed</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Every app can add scripts to every page. Remove apps you no longer use, and check the theme code they leave behind.</li>
              <li>Upload product photos at a sensible size (around 2,000 pixels wide is plenty) and compress them first.</li>
              <li>Fewer sliders and pop-ups on the home page usually means a faster first screen on phones.</li>
            </ul>

            <h3 className="mt-8 text-h4 text-fg">Schema (structured data)</h3>
            <p className="mt-3">
              Most current Shopify themes add Product schema with price and stock. Check yours with our free{" "}
              <Link href="/tools/schema-checker">schema checker</Link>. For FAQs, write the questions on the page, then make the code
              with the <Link href="/tools/faq-schema-generator">FAQ schema generator</Link> and add it to the page or template. Avoid
              installing two apps that both add Product schema: duplicate blocks can disagree on price or stock.
            </p>

            <h3 className="mt-8 text-h4 text-fg">robots.txt and AI crawlers</h3>
            <p className="mt-3">
              Shopify&apos;s default robots.txt already blocks the cart, checkout and search pages. To change it, add a
              robots.txt.liquid template in your theme code. Only edit it if you know why: a wrong rule can hide your whole store.
              Use the <Link href="/tools/ai-crawler-checker">AI crawler checker</Link> to see whether ChatGPT, Perplexity and
              other AI tools can read your store.
            </p>
          </div>
        </Section>

        <QaSection id="shop-faq" title="Shopify SEO checker: common questions" items={FAQ}>
          <p className="text-body leading-relaxed text-fg-soft">
            Not on Shopify? Use the{" "}
            <Link href="/tools/wordpress-seo-checker" className="font-medium text-primary underline-offset-4 hover:underline">
              WordPress SEO checker
            </Link>{" "}
            or the general{" "}
            <Link href="/free-check" className="font-medium text-primary underline-offset-4 hover:underline">
              free website SEO checker
            </Link>
            .
          </p>
          <SourcesList
            links={[
              { href: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls", label: "Google Search Central: duplicate URLs and canonical tags" },
              { href: "https://developers.google.com/search/docs/appearance/title-link", label: "Google Search Central: how Google writes page titles in results" },
              { href: "https://developers.google.com/search/docs/crawling-indexing/robots/intro", label: "Google Search Central: introduction to robots.txt" },
            ]}
          />
        </QaSection>
      </HideWhenFreeCheckResult>
    </>
  );
}

const FAQ: Qa[] = [
  {
    q: "Is Shopify good for SEO?",
    a: (
      <>
        Yes, for most stores. Shopify makes your sitemap, robots.txt and canonical tags for you, and pages load over HTTPS. What it
        can&apos;t do for you is write good titles and product descriptions, keep apps from slowing the store down, or get other
        websites to mention you. That part is still your work.
      </>
    ),
  },
  {
    q: "How do I edit meta titles in Shopify?",
    a: (
      <>
        For the home page, go to Online Store → Preferences. For a product, collection, page or blog post, open it and edit the
        &quot;Search engine listing&quot; section at the bottom. Keep the title under about 60 characters, with the main search
        phrase first.
      </>
    ),
  },
  {
    q: "Why does Shopify create duplicate URLs?",
    a: (
      <>
        Because a product can be reached inside a collection (/collections/name/products/item) as well as on its own
        (/products/item). Shopify points the canonical tag at the /products/ address, so it is not a penalty, but linking to the
        main address from your theme keeps Google&apos;s crawling simple.
      </>
    ),
  },
];
