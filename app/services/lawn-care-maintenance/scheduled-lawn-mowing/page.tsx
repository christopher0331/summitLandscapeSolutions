import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EstimateForm } from "../../../components/estimate-form";

const PAGE_PATH = "/services/lawn-care-maintenance/scheduled-lawn-mowing";
const CANONICAL = `https://summitlandscapesolutions.co${PAGE_PATH}`;
const linkClass =
  "font-semibold text-emerald-700 underline decoration-2 underline-offset-4 hover:text-emerald-800";

const toc = [
  { id: "includes", label: "What's Included" },
  { id: "mowing-practices", label: "Mowing Practices That Help a Lawn" },
  { id: "edging", label: "Edging and Clean Lines" },
  { id: "noise-hours", label: "Equipment Noise and Work Hours" },
  { id: "planning-notes", label: "Planning Notes" },
  { id: "faq", label: "Common Questions" },
  { id: "related", label: "Related Services" },
  { id: "estimate", label: "Request an Estimate" },
];

const relatedServices = [
  { name: "Year-Round Maintenance Plans", href: "/services/lawn-care-maintenance/year-round-maintenance-plans" },
  { name: "Seasonal Yard Cleanups", href: "/services/lawn-care-maintenance/seasonal-yard-cleanups" },
  { name: "Sod and Turf Installation", href: "/services/landscaping/sod-turf-installation" },
  { name: "Planting Installation", href: "/services/landscaping/planting-installation" },
  { name: "Lawn Care and Maintenance", href: "/services/lawn-care-maintenance" },
];

const faqs = [
  {
    question: "What is included in scheduled lawn care?",
    answer:
      "Scheduled lawn care is reliable mowing based on your property's needs and seasonal growth. Each visit includes lawn mowing, edging, weed trimming, and debris cleanup, with attention to detail to keep your lawn neat, healthy, and professionally maintained. The exact scope and visit schedule for your property are set after we see it.",
  },
  {
    question: "How often should a lawn be mowed?",
    answer:
      "It depends on the season and how fast the grass is growing. WSU Extension in King County says to mow regularly to about 2 to 3 inches, to remove only one-third of the grass length at each mowing, and to mow weekly in spring. Our service is tailored to season and grass growth, and we set the visit rhythm for your property during the free on-site consultation rather than promising one schedule for every lawn.",
  },
  {
    question: "Should grass clippings be left on the lawn?",
    answer:
      "Often, yes. WSU Extension in King County says mulch-mowing, which means leaving the clippings on the lawn, provides free nitrogen and does not cause thatch build-up. The WSU Pacific Northwest gardener's handbook says removing clippings is optional, that finely chopped clippings can be beneficial, and that longer clippings should be removed because they can damage the turfgrass. It also says to remove clippings if the lawn has excessive weeds, because weed seeds are returned with mulched clippings. We discuss clipping handling for your lawn during the consultation.",
  },
  {
    question: "Why do mower blades matter?",
    answer:
      "The WSU handbook says to use a mower with a sharp blade to prevent tearing the leaf tips, which keeps a lawn looking neat and well-trimmed. It shows frayed, straw-colored leaf tips as an example of mowing injury from a dull mower. WSU Extension in King County also recommends sharpening mower blades or buying a new blade each spring.",
  },
  {
    question: "Are there rules about when lawn equipment can be used?",
    answer:
      "Yes, and they vary by city. The City of Seattle's noise code lists general hours for construction and maintenance work of 7 a.m. to 10 p.m. on weekdays and 9 a.m. to 10 p.m. on weekends and legal holidays, with shorter hours in multifamily and neighborhood commercial zones. Burien's municipal code lists sound from lawnmowers and similar equipment at residential property as a public disturbance noise between 10 p.m. and 7 a.m. on weekdays and 10 p.m. and 9 a.m. on weekends. Homeowners associations and building managers may add their own rules, so we confirm any limits for your property when we plan visit times. This is not legal advice.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes. We provide free on-site consultations within our Burien and Seattle service area for residential and commercial properties. We evaluate your site conditions, goals, and budget before recommending a scope. Share a few details and we will follow up within one business day.",
  },
];

export const metadata: Metadata = {
  title: "Scheduled Lawn Care | Summit Landscape Seattle",
  description:
    "Reliable scheduled mowing, edging, weed trimming, and debris cleanup for Seattle-area lawns, tailored to season and grass growth. See what WSU Extension recommends and ask for a free on-site consultation.",
  alternates: {
    canonical: CANONICAL,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "LandscapingBusiness"],
      "@id": `${CANONICAL}#business`,
      name: "Summit Landscape Solutions",
      url: "https://summitlandscapesolutions.co",
      telephone: "+1-206-724-1936",
      image: "https://summitlandscapesolutions.co/summit-logo.png",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Burien",
        addressRegion: "WA",
        addressCountry: "US",
      },
      areaServed: {
        "@type": "Place",
        name: "Seattle and South King County",
      },
    },
    {
      "@type": "Service",
      "@id": `${CANONICAL}#service`,
      name: "Scheduled Lawn Care",
      serviceType: "Scheduled lawn mowing and care",
      provider: { "@id": `${CANONICAL}#business` },
      areaServed: { "@type": "Place", name: "Seattle and South King County" },
      url: CANONICAL,
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${CANONICAL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://summitlandscapesolutions.co/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://summitlandscapesolutions.co/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Lawn Care and Maintenance",
          item: "https://summitlandscapesolutions.co/services/lawn-care-maintenance",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Scheduled Lawn Care",
          item: CANONICAL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${CANONICAL}#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function ScheduledLawnCarePage() {
  const images = {
    hero: "/0DA44278-D1DC-4678-933D-AF3D8B1937A0_4_5005_c.jpeg",
    beds: "/3768CA9B-5E74-4FE3-967B-AAC1F92194C3_4_5005_c.jpeg",
    edge: "/624D1698-E0BC-4CA3-802D-C4DE71EC7663_4_5005_c.jpeg",
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <nav className="text-sm text-slate-500">
        <Link href="/services" className="transition hover:text-emerald-700">
          Services
        </Link>
        <span className="mx-2">/</span>
        <Link href="/services/lawn-care-maintenance" className="transition hover:text-emerald-700">
          Lawn Care and Maintenance
        </Link>
      </nav>

      <section className="relative mt-4 isolate overflow-hidden rounded-3xl border border-slate-200">
        <Image
          src={images.hero}
          alt="Newly installed lawn with brick edging and flowering shrubs, from a Summit Landscape project"
          fill
          priority
          className="object-cover"
          sizes="(min-width: 1024px) 1200px, 100vw"
        />
        <div className="absolute inset-0 bg-slate-900/55" />
        <div className="relative min-h-[440px] p-8 md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
            Lawn Care and Maintenance
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-white md:text-5xl">
            Scheduled Lawn Care for Seattle-Area Yards
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-slate-100">
            Summit Landscape Solutions is a Burien-based team serving South King County and Seattle.
            We provide reliable mowing, edging, and blow-off service tailored to season and grass
            growth.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#estimate"
              className="rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Get Free Quote
            </Link>
            <Link
              href="/services/lawn-care-maintenance"
              className="rounded-full border border-white/50 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              View Lawn Care
            </Link>
          </div>
        </div>
      </section>

      <nav aria-label="On this page" className="mt-10 rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
        <h2 className="text-xl font-semibold text-slate-900">On This Page</h2>
        <ol className="mt-3 grid list-decimal gap-2 pl-5 text-emerald-800 md:grid-cols-2">
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="font-medium hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-6 rounded-2xl border-l-4 border-emerald-600 bg-white p-5 text-slate-700 shadow-sm">
        <strong className="text-slate-900">Good to know:</strong> This page is about recurring
        mowing and edging visits. For a package that covers the whole year, see{" "}
        <Link href="/services/lawn-care-maintenance/year-round-maintenance-plans" className={linkClass}>
          year-round maintenance plans
        </Link>
        . For leaf and bed cleanup at the change of seasons, see{" "}
        <Link href="/services/lawn-care-maintenance/seasonal-yard-cleanups" className={linkClass}>
          seasonal yard cleanups
        </Link>
        .
      </div>

      <section id="includes" className="mt-10 scroll-mt-24">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">What&apos;s Included</h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          The exact scope and visit schedule are set after we see your property. The service itself
          is built around the work below.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">Scheduled mowing</h3>
            <p className="mt-2 text-sm text-slate-600">
              Reliable scheduled mowing based on your property&apos;s needs and seasonal growth.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">Mowing, edging, trimming, and cleanup</h3>
            <p className="mt-2 text-sm text-slate-600">
              Lawn mowing, edging, weed trimming, and debris cleanup are included with each visit.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">Attention to detail</h3>
            <p className="mt-2 text-sm text-slate-600">
              Care to keep your lawn neat, healthy, and professionally maintained from visit to
              visit.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">Consistent, dependable service</h3>
            <p className="mt-2 text-sm text-slate-600">
              Quality you can count on. We do not publish package prices on this page. Pricing is
              set after the free on-site consultation, and maintenance can run on a service
              agreement reviewed annually.
            </p>
          </article>
        </div>
      </section>

      <section id="mowing-practices" className="scroll-mt-24 mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Mowing Practices That Help a Lawn</h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          Mowing is more than cutting grass. These points come from WSU Extension, and they are the
          reference we point to when we talk about how a lawn should be mowed.
        </p>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">Height and the one-third rule</h3>
        <p className="mt-2 text-slate-700">
          <a
            href="https://extension.wsu.edu/king/mg-home/gardening-resources/tip-sheets/tip-sheet-11"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            WSU Extension in King County
          </a>{" "}
          says to mow regularly to about 2 to 3 inches and to remove only one-third of the grass
          length at each mowing, which it says encourages deeper roots, better drought and disease
          resistance, and helps crowd out weeds. It adds that cutting too much of the grass length at
          once stresses the grass, and recommends weekly mowing in spring. The{" "}
          <a
            href="https://extension.wsu.edu/pnw-gardeners-handbook/chapter-10-lawns/"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            WSU Pacific Northwest gardener&apos;s handbook
          </a>{" "}
          says not to remove more than 30 percent of the leaf blade in a single mowing, not to lower
          the cutting height by more than half an inch per mowing or the lawn can be scalped, and to
          mow at regular intervals. Its table of suggested heights for western Washington lists 2 to
          3 inches for tall fescue and 1 to 2½ inches for Kentucky bluegrass, fine fescue, and
          perennial ryegrass, so the right height depends on the grass in your lawn.
        </p>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">Sharp blades</h3>
        <p className="mt-2 text-slate-700">
          The WSU handbook says to use a mower with a sharp blade to prevent tearing the leaf tips,
          and shows frayed, straw-colored leaf tips as the result of a dull mower. WSU Extension in
          King County also advises sharpening the mower blades, or buying a new blade, each spring
          if it was not done at the end of the last season.
        </p>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">What to do with clippings</h3>
        <p className="mt-2 text-slate-700">
          WSU Extension in King County says mulch-mowing, meaning leaving the grass clippings on the
          lawn, provides free nitrogen and does not cause thatch build-up. The handbook says removing
          clippings is optional and that finely chopped clippings can provide nutrients and organic
          matter, but that longer clippings should be removed because they can damage the turfgrass,
          and clippings should also be removed if the lawn has excessive weeds, because weed seeds
          are returned with mulched clippings. Clipping handling for your lawn is part of the
          consultation, not a one-size-fits-all rule.
        </p>
      </section>

      <section id="edging" className="scroll-mt-24 mt-10">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Edging and Clean Lines</h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          Edging, weed trimming, and blow-off are what make a mowed lawn look finished, and they are
          part of each visit. The photos below are from Summit&apos;s project archive. They show
          kinds of edged lawns and beds we work on and are not before-and-after claims for a single
          property.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <Image
              src={images.hero}
              alt="Newly installed lawn with brick edging and flowering shrubs, from a Summit Landscape project"
              width={1200}
              height={900}
              className="h-44 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-slate-900">A lawn with a defined edge</h3>
              <p className="mt-2 text-sm text-slate-600">
                Brick edging between a lawn and a planted bed gives the mower and trimmer a clear
                line to follow. If you do not have an edge yet, we can talk through options during
                the consultation.
              </p>
            </div>
          </article>
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <Image
              src={images.beds}
              alt="Rounded shrubs, ornamental grasses, and mulch behind a low stone wall, from a Summit Landscape project"
              width={1200}
              height={900}
              className="h-44 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-slate-900">Beds that stay crisp</h3>
              <p className="mt-2 text-sm text-slate-600">
                Rounded shrubs, grasses, and mulch behind a low masonry edge are an example of a bed
                that is easy to keep tidy alongside a lawn.
              </p>
            </div>
          </article>
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <Image
              src={images.edge}
              alt="Shrubs and ornamental grasses in a masonry-edged planting bed, from a Summit Landscape project"
              width={1200}
              height={900}
              className="h-44 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-slate-900">Trimming around hard edges</h3>
              <p className="mt-2 text-sm text-slate-600">
                A masonry-edged bed is one of the places weed trimming and debris cleanup finish the
                job after mowing.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section id="noise-hours" className="scroll-mt-24 mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Equipment Noise and Work Hours</h2>
        <p className="mt-3 text-slate-700">
          Mowers, trimmers, and blowers make noise, and cities set rules about when they can be
          used. This section summarizes what two of the cities we serve publish. It is not legal
          advice, and rules differ by city, zoning, and homeowners association.
        </p>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">Seattle</h3>
        <p className="mt-2 text-slate-700">
          The Seattle Department of Construction and Inspections&apos;{" "}
          <a
            href="https://www.seattle.gov/construction-and-inspections/codes/codes-we-enforce-(a-z)/noise-code"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            noise code page
          </a>{" "}
          says that, in general, construction and maintenance work is allowed from 7:00 a.m. to
          10:00 p.m. on weekdays and 9:00 a.m. to 10:00 p.m. on weekends and legal holidays. In
          Lowrise, Midrise, Highrise, Residential Commercial, and Neighborhood Commercial zones, it
          lists 7:00 a.m. to 7:00 p.m. on weekdays and 9:00 a.m. to 7:00 p.m. on weekends and legal
          holidays. Its{" "}
          <a
            href="https://www.seattle.gov/construction-and-inspections/codes/changes-to-code/leaf-blower-best-practices"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            leaf blower best practices page
          </a>{" "}
          recommends staying 50 feet away from people or pets, avoiding use too early or too late,
          speaking with neighbors about the best hours, starting at the edges of the yard and
          blowing away from neighboring properties and streets, and limiting the number of blowers in
          a small area. For typical use it suggests looking for blowers that operate at 65 decibels
          or below.
        </p>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">Burien</h3>
        <p className="mt-2 text-slate-700">
          The City of Burien&apos;s municipal code, in{" "}
          <a
            href="https://www.codepublishing.com/WA/Burien/html/Burien09/Burien09105.html"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            BMC 9.105.410
          </a>
          , lists sounds from residential property relating to temporary projects for the
          maintenance or repair of homes, grounds, and appurtenances, including lawnmowers and
          powered hand tools, as public disturbance noise between 10:00 p.m. and 7:00 a.m. on
          weekdays and 10:00 p.m. and 9:00 a.m. on weekends.
        </p>

        <p className="mt-4 text-slate-700">
          We plan visit times with these limits in mind, and we confirm any homeowners association
          or building-manager rules for your property during the consultation.
        </p>
      </section>

      <section id="planning-notes" className="scroll-mt-24 mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Planning Notes</h2>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">Schedule and service level</h3>
        <p className="mt-2 text-slate-700">
          Scheduled lawn care is tailored to season and grass growth, so the visit rhythm is set
          after we see your property and talk through how you use the lawn. Commercial and
          multi-family properties are sized to how visible and how busy the site is. If you want a
          single plan that also covers cleanups and seasonal tasks, a{" "}
          <Link href="/services/lawn-care-maintenance/year-round-maintenance-plans" className={linkClass}>
            year-round maintenance plan
          </Link>{" "}
          may fit better.
        </p>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">What this service does not include</h3>
        <p className="mt-2 text-slate-700">
          Mowing, edging, weed trimming, and debris cleanup are the service. Lawn treatments,
          installation work, and seasonal cleanups are separate services with their own scope. A new
          lawn is covered under{" "}
          <Link href="/services/landscaping/sod-turf-installation" className={linkClass}>
            sod and turf installation
          </Link>
          , and leaf and bed cleanup at the change of seasons is covered under{" "}
          <Link href="/services/lawn-care-maintenance/seasonal-yard-cleanups" className={linkClass}>
            seasonal yard cleanups
          </Link>
          .
        </p>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">Estimates, agreements, and timing</h3>
        <p className="mt-2 text-slate-700">
          On-site estimates are free within our Burien and Seattle service area, and we follow up
          within one business day. Maintenance can run on a service agreement reviewed annually.
          Availability varies by season. Spring and summer fill quickly, and the company recommends
          reaching out 4 to 8 weeks before an ideal start date. That is a planning guideline, not a
          guaranteed start date.
        </p>

        <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
          Scope, visit schedule, and pricing are set after the free on-site consultation. We do not
          publish package prices on this page.
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Common Questions</h2>
        <div className="mt-5 space-y-5">
          {faqs.map((item) => (
            <article key={item.question}>
              <h3 className="text-xl font-semibold text-slate-900">{item.question}</h3>
              <p className="mt-2 text-slate-700">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="related" className="scroll-mt-24 mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-2xl font-semibold text-slate-900">Related Services</h2>
        <p className="mt-3 text-slate-600">
          Scheduled lawn care is often paired with seasonal cleanups, a year-round plan, or a new
          lawn or planting project.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {relatedServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-700 hover:text-emerald-700"
            >
              {service.name}
            </Link>
          ))}
        </div>
      </section>

      <section
        id="estimate"
        className="scroll-mt-24 mt-10 rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_8px_24px_rgba(15,23,42,0.05)] md:p-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-emerald-700">
          Free Estimate
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-slate-900">
          Request a quote for scheduled lawn care.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
          Share a few details and we&apos;ll follow up within one business day to schedule a free
          on-site consultation.
        </p>
        <div className="mt-6">
          <EstimateForm
            variant="compact"
            source="Service: Scheduled Lawn Care"
            defaultServiceInterest="lawn-care-maintenance"
          />
        </div>
        <p className="mt-6 text-xs text-slate-500">
          Prefer a longer form?{" "}
          <Link
            href="/contact#estimate"
            className="font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Use our full estimate form
          </Link>{" "}
          or call{" "}
          <a
            href="tel:+12067241936"
            className="font-semibold text-emerald-700 hover:text-emerald-800"
          >
            206.724.1936
          </a>
          .
        </p>
      </section>
    </div>
  );
}
