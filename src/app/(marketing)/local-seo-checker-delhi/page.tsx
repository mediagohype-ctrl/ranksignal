import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { BRAND, bookCallHref, brandAddressLine, hasBrandAddress } from "@/lib/brand";
import { JsonLd, Section } from "@/components/marketing/ui";
import { FreeCheckTool, HideWhenFreeCheckResult } from "@/components/marketing/free-check-tool";
import { QaSection, SourcesList, type Qa } from "@/components/marketing/answers";
import { newTabProps } from "@/components/marketing/plans";
import { staticPageMetadata } from "@/lib/seo/metadata";
import { PAGE_SEO } from "@/lib/seo/pages";
import { breadcrumbLd, faqLdFromQa, postalAddressLd, webPageLd } from "@/lib/seo/schema";

// One city page only, with real Delhi content (SEO sheet, 3 Dec 2026): copy-paste pages for many cities count as doorway
// pages. The office address comes from BRAND_ADDRESS_* (never hard-coded) and is shown only when it is set. A map is a
// link, not an iframe: the site's CSP (next.config.ts frame-src) does not allow Google Maps frames.
const PATH = "/local-seo-checker-delhi" as const;
const DESCRIPTION = PAGE_SEO[PATH].description;

export const metadata: Metadata = staticPageMetadata(PATH, {
  keywords: ["local SEO checker Delhi", "local SEO Delhi", "Google Maps ranking Delhi", "local SEO audit Delhi"],
});

const PROSE =
  "mx-auto max-w-3xl text-body leading-relaxed text-fg-soft [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-4 [&_a:hover]:underline";

export default function LocalSeoCheckerDelhiPage() {
  const base = BRAND.appUrl.replace(/\/$/, "");
  const address = hasBrandAddress() ? brandAddressLine() : "";
  const addressLd = postalAddressLd();
  const mapHref = address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BRAND.name}, ${address}`)}` : "";
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Local SEO checker for Delhi businesses",
            url: `${base}${PATH}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any",
            description: DESCRIPTION,
            offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
            areaServed: { "@type": "City", name: "Delhi" },
            provider: {
              "@type": "Organization",
              name: BRAND.name,
              url: BRAND.appUrl,
              ...(addressLd ? { address: addressLd } : {}),
            },
          },
          faqLdFromQa(FAQ),
          webPageLd(PATH, { base }),
          breadcrumbLd([{ name: "Local SEO checker Delhi", path: PATH }], base),
        ]}
      />
      <section aria-labelledby="dl-title" className="relative overflow-hidden">
        <div className="container-marketing pb-6 pt-8 text-center sm:pb-8 sm:pt-14">
          <h1 id="dl-title" className="mk-label text-primary">
            Local SEO checker for Delhi businesses
          </h1>
          <p className="mx-auto mt-3 max-w-[22ch] text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-fg sm:text-[2.75rem]">
            Do people near you in Delhi find you first?
          </p>
          <p className="mx-auto mt-3 max-w-[36rem] text-[1.0625rem] text-fg-soft">
            A local SEO check for Delhi businesses shows whether your website and listings are set up to appear when people nearby
            search for what you sell. Enter your website address to start.
          </p>
        </div>
      </section>
      <section id="dl-tool" aria-label="Run the free local SEO check" className="scroll-mt-24 pb-12 sm:pb-16">
        <div className="container-marketing">
          <FreeCheckTool bookHref={bookCallHref()} />
        </div>
      </section>

      <HideWhenFreeCheckResult>
        <Section labelledBy="dl-how" tone="surface">
          <div className={PROSE}>
            <h2 id="dl-how" className="text-h2 text-fg">
              What decides who shows up in Delhi local searches
            </h2>
            <p className="mt-4">
              When someone types &quot;AC repair near me&quot; or &quot;CA in Saket&quot;, Google mixes three things: how close the
              business is, how well its listing and website match the search, and how well known it is (reviews, mentions on other
              sites). You can&apos;t move your shop, but you can work on the other two.
            </p>

            <h3 className="mt-8 text-h4 text-fg">1. Google Business Profile</h3>
            <p className="mt-3">
              Your free Google Business Profile is what appears on Google Maps. Verify it, choose the most exact main category, add
              your opening hours, photos and the areas you serve. If you visit customers across Delhi NCR rather than having them
              come to you, set a service area instead of showing a street address.
            </p>

            <h3 className="mt-8 text-h4 text-fg">2. The same name, address and phone everywhere</h3>
            <p className="mt-3">
              Delhi customers also search on JustDial, Sulekha and IndiaMART, and AI assistants read those listings too. Use exactly
              the same business name, address and phone number on your website, Google profile and every directory. Small
              differences (&quot;Shop 12, Lajpat Nagar 2&quot; on one site, &quot;Lajpat Nagar-II&quot; on another) make it harder
              for Google to be sure they are all you.
            </p>

            <h3 className="mt-8 text-h4 text-fg">3. Say where you work, in words</h3>
            <p className="mt-3">
              Your website should name the areas you really serve, for example &quot;home tutors in Dwarka and Janakpuri&quot; or
              &quot;a clinic near Lajpat Nagar metro station&quot;. Put your address and phone number on the contact page as text,
              not only inside an image.
            </p>

            <h3 className="mt-8 text-h4 text-fg">4. Reviews in Hindi and English</h3>
            <p className="mt-3">
              Ask happy customers for a Google review soon after the job, in whichever language they are comfortable with. Reply to
              every review, including the bad ones, politely and in the same language. Never buy reviews: Google removes them and
              can suspend the listing.
            </p>

            <p className="mt-8">
              The full step-by-step version is in our guide on{" "}
              <Link href="/learn/rank-on-google-maps-india">how to rank on Google Maps in India</Link>. Prefer to have it done for
              you? See our <Link href="/seo-services-small-business">affordable SEO services for small businesses</Link>.
            </p>
          </div>
        </Section>

        <Section labelledBy="dl-office">
          <div className="mx-auto max-w-3xl">
            <h2 id="dl-office" className="text-h2 text-fg">
              A Delhi team
            </h2>
            <p className="mt-4 text-body leading-relaxed text-fg-soft">
              {BRAND.name} is run from New Delhi. We check Delhi websites the same way we check our own, and you can talk to us in
              English or Hindi.
            </p>
            {address && (
              <div className="mt-6 flex gap-3 rounded-xl border border-border bg-surface p-4 text-body text-fg-soft">
                <MapPin aria-hidden size={18} className="mt-1 shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-fg">Office</p>
                  <address className="not-italic">{address}</address>
                  <a
                    href={mapHref}
                    {...newTabProps(mapHref)}
                    className="mt-2 inline-block font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            )}
          </div>
        </Section>

        <QaSection id="dl-faq" tone="surface" title="Local SEO in Delhi: common questions" items={FAQ}>
          <SourcesList
            links={[
              { href: "https://support.google.com/business/answer/7091", label: "Google Business Profile Help: tips to improve your local ranking" },
              { href: "https://support.google.com/business/answer/3038177", label: "Google Business Profile Help: guidelines for representing your business" },
            ]}
          />
        </QaSection>
      </HideWhenFreeCheckResult>
    </>
  );
}

const FAQ: Qa[] = [
  {
    q: "How do I rank in local searches in Delhi?",
    a: (
      <>
        Verify your Google Business Profile with the right category, keep your name, address and phone the same on your website,
        JustDial, Sulekha and other listings, name the areas you serve on your website, and collect regular Google reviews. Run the
        free check above to see what your website is missing.
      </>
    ),
  },
  {
    q: "Is Google Business Profile free?",
    a: (
      <>
        Yes. Creating, verifying and updating a Google Business Profile is free. Be careful with calls offering to
        &quot;verify&quot; or &quot;rank&quot; your listing for a fee: Google itself never charges for this.
      </>
    ),
  },
  {
    q: "Do I need a shop address to show up on Google Maps?",
    a: (
      <>
        No. If you go to your customers (plumbers, tutors, home services), you can hide your address and set a service area, such
        as South Delhi or Noida. You still need a real location for Google to verify.
      </>
    ),
  },
];
