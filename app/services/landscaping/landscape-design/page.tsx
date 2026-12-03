import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EstimateForm } from "../../../components/estimate-form";

const PAGE_PATH = "/services/landscaping/landscape-design";
const CANONICAL = `https://summitlandscapesolutions.co${PAGE_PATH}`;
const linkClass =
  "font-semibold text-emerald-700 underline decoration-2 underline-offset-4 hover:text-emerald-800";

const toc = [
  { id: "includes", label: "What's Included" },
  { id: "site-conditions", label: "Reading Your Site" },
  { id: "water-wise", label: "Grouping Plants by Water Needs" },
  { id: "who-designs", label: "Who Can Design a Landscape" },
  { id: "planning-notes", label: "Planning Notes" },
  { id: "faq", label: "Common Questions" },
  { id: "related", label: "Related Services" },
  { id: "estimate", label: "Request an Estimate" },
];

const relatedServices = [
  { name: "Design-Build", href: "/services/landscaping/design-build" },
  { name: "Planting Installation", href: "/services/landscaping/planting-installation" },
  { name: "Sod and Turf Installation", href: "/services/landscaping/sod-turf-installation" },
  { name: "Pavers, Patios and Walkways", href: "/services/hardscaping/paver-patios-walkways" },
  { name: "Landscaping", href: "/services/landscaping" },
];

const faqs = [
  {
    question: "What is included in landscape design?",
    answer:
      "Landscape design is site-aware design concepts with planting palettes suited to Seattle microclimates. It starts with a customized site evaluation and design consultation tailored to your property, lifestyle, and landscape goals. It includes expert guidance on layout, plant selections, materials, and functional features suited to Seattle conditions, plus clear design recommendations, project planning, scheduling guidance, and transparent pricing. The process is detail-driven, focused on beauty, functionality, and a final review to ensure your vision is brought to life.",
  },
  {
    question: "What will I receive at the end of the design work?",
    answer:
      "This page does not describe a set format for design materials, and we do not publish one here. What the design work produces for your property, and in what form, is discussed during the free on-site consultation and written into the agreement.",
  },
  {
    question: "What does 'suited to Seattle microclimates' mean?",
    answer:
      "WSU Extension in King County says that throughout Western Washington, varied topography gives rise to many microclimates, which it defines as areas where local conditions may differ from those of the surrounding climate zone. It points gardeners to the WSU publication How to Determine Your Garden Microclimate for help understanding their unique growing conditions. We look at the conditions on your property before recommending plants rather than assuming one palette fits every yard.",
  },
  {
    question: "Is landscape design the same as design-build?",
    answer:
      "No. Landscape design is the design side: site evaluation, layout, plant and material guidance, and recommendations. Design-build is a way of running the whole project, with one team managing it from concept through installation, or installing from plans provided by a landscape architect you have already engaged. If you want one team to handle both, start with the design-build page.",
  },
  {
    question: "Do I need a licensed landscape architect?",
    answer:
      "Landscape architecture is a licensed profession in Washington, and the Washington Department of Licensing issues the license. Washington law, RCW 18.96.220, also says the landscape architect chapter does not affect or prevent several activities, including landscape design on residential properties and the preparation of construction documents such as planting plans. This page does not claim that Summit holds a landscape architect license, and it does not give legal advice. If a project needs a licensed landscape architect, or you already have one, we can talk through how installation would work from those plans.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes. We provide free on-site consultations within our Burien and Seattle service area for residential and commercial properties. We evaluate your site conditions, goals, and budget before recommending a scope. Share a few details and we will follow up within one business day. Installation projects are covered by a written agreement that outlines scope, materials, timeline, and pricing.",
  },
];

export const metadata: Metadata = {
  title: "Landscape Design | Summit Landscape Seattle",
  description:
    "Site-aware landscape design for Seattle-area yards, with planting palettes suited to local microclimates and guidance on layout, plants, and materials. Ask for a free on-site consultation.",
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
      name: "Landscape Design",
      serviceType: "Landscape design",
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
          name: "Landscaping",
          item: "https://summitlandscapesolutions.co/services/landscaping",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Landscape Design",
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

export default function LandscapeDesignPage() {
  const images = {
    hero: "/624D1698-E0BC-4CA3-802D-C4DE71EC7663_4_5005_c.jpeg",
    beds: "/3768CA9B-5E74-4FE3-967B-AAC1F92194C3_4_5005_c.jpeg",
    patio: "/4D5D2F3B-6E57-42E6-9A7B-FA93E82718F5_4_5005_c.jpeg",
    sideYard: "/65FC3407-D760-4963-A301-54194C7778CD_4_5005_c.jpeg",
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
        <Link href="/services/landscaping" className="transition hover:text-emerald-700">
          Landscaping
        </Link>
      </nav>

      <section className="relative mt-4 isolate overflow-hidden rounded-3xl border border-slate-200">
        <Image
          src={images.hero}
          alt="Shrubs and ornamental grasses in a masonry-edged planting bed, from a Summit Landscape project"
          fill
          priority
          className="object-cover"
          sizes="(min-width: 1024px) 1200px, 100vw"
        />
        <div className="absolute inset-0 bg-slate-900/55" />
        <div className="relative min-h-[440px] p-8 md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
            Landscaping
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-white md:text-5xl">
            Landscape Design for Seattle-Area Yards
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-slate-100">
            Summit Landscape Solutions is a Burien-based team serving South King County and Seattle.
            We offer site-aware design concepts with planting palettes suited to Seattle
            microclimates.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#estimate"
              className="rounded-full bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Get Free Quote
            </Link>
            <Link
              href="/services/landscaping"
              className="rounded-full border border-white/50 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              View Landscaping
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
        <strong className="text-slate-900">Good to know:</strong> This page is about the design side
        of a landscape project. If you want one team to manage the whole project from concept through
        installation, see{" "}
        <Link href="/services/landscaping/design-build" className={linkClass}>
          design-build
        </Link>
        . To see how plants are put in the ground, see{" "}
        <Link href="/services/landscaping/planting-installation" className={linkClass}>
          planting installation
        </Link>
        .
      </div>

      <section id="includes" className="mt-10 scroll-mt-24">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">What&apos;s Included</h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          The exact scope is set after we see your property. The service itself is built around the
          work below.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">Site evaluation and design consultation</h3>
            <p className="mt-2 text-sm text-slate-600">
              A customized evaluation and consultation tailored to your property, lifestyle, and
              landscape goals.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">Layout, plants, materials, and features</h3>
            <p className="mt-2 text-sm text-slate-600">
              Expert guidance on layout, plant selections, materials, and functional features suited
              to Seattle conditions.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">Recommendations and planning</h3>
            <p className="mt-2 text-sm text-slate-600">
              Clear design recommendations, project planning, scheduling guidance, and transparent
              pricing.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-slate-900">A detail-driven process and final review</h3>
            <p className="mt-2 text-sm text-slate-600">
              A process focused on beauty, functionality, and a final review to ensure your vision is
              brought to life. We do not publish package prices on this page.
            </p>
          </article>
        </div>
      </section>

      <section id="site-conditions" className="scroll-mt-24 mt-10 grid gap-6 md:grid-cols-2">
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <Image
            src={images.beds}
            alt="Rounded shrubs, ornamental grasses, and mulch behind a low stone wall, from a Summit Landscape project"
            width={1400}
            height={900}
            className="h-full w-full object-cover"
          />
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-2xl font-semibold text-slate-900">Reading Your Site</h2>
          <p className="mt-3 text-slate-600">
            A design starts with the conditions on the property. A{" "}
            <a
              href="https://wpcdn.web.wsu.edu/extension/uploads/sites/57/2020/12/Landscaping-with-Native-Plants.pdf"
              className={linkClass}
              rel="noopener noreferrer"
              target="_blank"
            >
              WSU Extension Master Gardener article
            </a>{" "}
            says the key to success in choosing native plants is matching the plants to the site,
            and that the closer the match, the easier the maintenance. It says to note the
            property&apos;s sunny and shaded areas.
          </p>
          <p className="mt-3 text-slate-600">
            <a
              href="https://extension.wsu.edu/king/mg-home/gardening-resources/tip-sheets/tip-sheet-3"
              className={linkClass}
              rel="noopener noreferrer"
              target="_blank"
            >
              WSU Extension in King County
            </a>{" "}
            describes sun as at least 5 to 6 hours of direct sunlight each day during the growing
            season, partial shade as 2 to 4 hours of sun a day, and shade as only filtered light for
            the entire day. It also says that varied topography gives rise to many microclimates
            across Western Washington, and that nursery plant labels usually indicate hardiness zone:
            you can use plants labeled for a lower zone than yours, but not a higher one. The{" "}
            <a
              href="https://planthardiness.ars.usda.gov/"
              className={linkClass}
              rel="noopener noreferrer"
              target="_blank"
            >
              USDA Plant Hardiness Zone Map
            </a>{" "}
            is the official map for confirming a zone by location.
          </p>
        </article>
      </section>

      <section id="gallery" className="scroll-mt-24 mt-10">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">From Our Project Archive</h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          These photos show kinds of outdoor work Summit does across the area. They are from our
          project archive and are not before-and-after claims for a single design project.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <Image
              src={images.hero}
              alt="Shrubs and ornamental grasses in a masonry-edged planting bed, from a Summit Landscape project"
              width={1200}
              height={900}
              className="h-44 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-slate-900">Planting beds</h3>
              <p className="mt-2 text-sm text-slate-600">
                Shrubs and ornamental grasses in a masonry-edged bed are an example of the planting
                work a design can lead to.
              </p>
            </div>
          </article>
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <Image
              src={images.patio}
              alt="Paved patio beside a slatted wood privacy screen, from a Summit Landscape project"
              width={1200}
              height={900}
              className="h-44 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-slate-900">Functional features</h3>
              <p className="mt-2 text-sm text-slate-600">
                A paved patio beside a slatted wood screen shows a functional feature that can be part of a
                layout alongside planting.
              </p>
            </div>
          </article>
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <Image
              src={images.sideYard}
              alt="Side yard with raised planters, a gravel path, and stepping stones, from a Summit Landscape project"
              width={1200}
              height={900}
              className="h-44 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-slate-900">Making a narrow space work</h3>
              <p className="mt-2 text-sm text-slate-600">
                Raised planters, a gravel path, and stepping stones in a narrow side yard are an
                example of layout and materials working together.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section id="water-wise" className="scroll-mt-24 mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Grouping Plants by Water Needs</h2>
        <p className="mt-3 text-slate-700">
          <a
            href="https://pubs.extension.wsu.edu/product/drought-tolerant-landscaping-for-washington-state-home-garden-series/"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            WSU Extension&apos;s drought-tolerant landscaping publication
          </a>{" "}
          describes a technique called hydrozones: portions of the landscape where plants with similar
          water needs are grouped. It says a hydrozone-based design encourages intelligent grouping
          of compatible plants, factoring in water needs, soil characteristics, and microclimate,
          and that planning hydrozones also helps homeowners decide what irrigation supplies they
          will need. It notes that low-water hydrozones are often located on the perimeter of the
          yard and medium-water hydrozones closer to the home, and that lawns, annuals, and vegetable
          gardens fall in the high-water category.
        </p>
        <p className="mt-3 text-slate-700">
          The same publication describes Western Washington as having wet, mild winters and dry
          summers. We raise questions like these during the site evaluation, because a plant
          selection that fits the way the yard is used and watered is part of what the design
          should account for. If you already know you want a new lawn as part of the plan, see{" "}
          <Link href="/services/landscaping/sod-turf-installation" className={linkClass}>
            sod and turf installation
          </Link>
          .
        </p>
      </section>

      <section id="who-designs" className="scroll-mt-24 mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Who Can Design a Landscape</h2>
        <p className="mt-3 text-slate-700">
          Landscape architecture is a licensed profession in Washington, and the{" "}
          <a
            href="https://dol.wa.gov/professional-licenses/landscape-architects"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            Washington Department of Licensing
          </a>{" "}
          issues that license. A separate state law,{" "}
          <a
            href="https://app.leg.wa.gov/RCW/default.aspx?cite=18.96.220"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            RCW 18.96.220
          </a>
          , says the landscape architect chapter does not affect or prevent several activities,
          including the preparation of construction documents such as planting plans, the design of
          irrigation systems, and landscape design on residential properties.
        </p>
        <p className="mt-3 text-slate-700">
          This page does not list a license number and does not claim that Summit holds a landscape
          architect license. It is not legal advice. If your project needs a licensed landscape
          architect, or you already have one, we can talk through how installation would work from
          those plans, which is covered on the{" "}
          <Link href="/services/landscaping/design-build" className={linkClass}>
            design-build page
          </Link>
          .
        </p>
      </section>

      <section id="planning-notes" className="scroll-mt-24 mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Planning Notes</h2>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">Existing trees and permits</h3>
        <p className="mt-2 text-slate-700">
          If your design involves existing trees, check the rules first. The Seattle Department of
          Construction and Inspections says its{" "}
          <a
            href="https://www.seattle.gov/construction-and-inspections/codes/codes-we-enforce-(a-z)/trees-and-codes"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            tree protection requirements
          </a>{" "}
          vary based on tree size, species, whether construction is occurring or proposed on the lot,
          and zoning; that certain trees are protected and may not be removed unless specific
          requirements are met; and that unlawful removal can carry expensive penalties. For a
          construction project on a site with large trees, it advises contacting SDCI early. SDCI
          also publishes guidance on{" "}
          <a
            href="https://www.seattle.gov/construction-and-inspections/permits/do-you-need-a-permit"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            whether a project needs a permit
          </a>
          . Outside Seattle, start with the local permitting office, such as the City of Burien&apos;s{" "}
          <a
            href="https://www.burienwa.gov/business/community_development"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            Community Development
          </a>{" "}
          department. Requirements can change and differ by city, so verify current standards before
          work begins. This page is not a permit determination.
        </p>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">Call 811 before digging</h3>
        <p className="mt-2 text-slate-700">
          A design that leads to installation will involve digging, and Washington law requires
          underground utilities to be located first. The{" "}
          <a
            href="https://www.utc.wa.gov/public-safety/pipeline-safety/call-you-dig/dig-law"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            Washington Utilities and Transportation Commission
          </a>{" "}
          says the locate service is provided free to the excavator and that, to comply with the
          state&apos;s dig law, RCW 19.122, you should call 811 or use{" "}
          <a
            href="https://wa811.com/"
            className={linkClass}
            rel="noopener noreferrer"
            target="_blank"
          >
            WA 811
          </a>{" "}
          at least two business days before you dig, excluding Saturday, Sunday, and legal holidays.
          This page is not legal advice.
        </p>

        <h3 className="mt-5 text-xl font-semibold text-slate-900">Agreements and timing</h3>
        <p className="mt-2 text-slate-700">
          Installation work that follows a design is covered by a written agreement that outlines
          scope, materials, timeline, and pricing. Availability varies by season. Spring and summer
          fill quickly, and the company recommends reaching out 4 to 8 weeks before an ideal start
          date. That is a planning guideline, not a guaranteed start date.
        </p>

        <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
          Scope, materials, timeline, and pricing are set after the free on-site consultation. We do
          not publish package prices on this page.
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
          Landscape design often leads into planting, a new lawn, hardscape work, or a design-build
          project.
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
          Request a quote for landscape design.
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
          Share a few details and we&apos;ll follow up within one business day to schedule a free
          on-site consultation.
        </p>
        <div className="mt-6">
          <EstimateForm
            variant="compact"
            source="Service: Landscape Design"
            defaultServiceInterest="landscape-design"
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
