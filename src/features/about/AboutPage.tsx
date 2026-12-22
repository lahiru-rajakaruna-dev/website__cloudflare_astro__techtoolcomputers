import BentoGrid from "@/components/ui/bento/BentoGrid";
import BentoTile, { TileArrow } from "@/components/ui/bento/BentoTile";
import Icon from "@/components/ui/Icon";
import MapTile from "@/components/ui/MapTile";
import {
  ABOUT_INTRO,
  ABOUT_SERVICES,
  FACILITIES,
  HOW_WE_WORK,
  type Facility,
} from "@/config/about";
import { SHOP_CONTACT, SHOP_MAP, SITE_PAGES } from "@/config/shop";

function FacilityTile({
  facility,
  className,
}: {
  facility: Facility;
  className: string;
}) {
  return (
    <BentoTile as="article" hasPadding={false} className={className}>
      <div className="from-base-300 to-base-200 relative grid aspect-4/3 place-items-center bg-linear-to-br">
        {facility.imageUrl ? (
          <img
            src={facility.imageUrl}
            alt={facility.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <Icon
            name={facility.iconName}
            className="text-base-content/40 size-14"
          />
        )}
      </div>
      <div className="space-y-1 p-4">
        <h3 className="font-display text-lg">{facility.title}</h3>
        <p className="text-base-content/70 text-sm">{facility.description}</p>
      </div>
    </BentoTile>
  );
}

/** About Us: who we are, what we offer, our facilities, how we work, and where to find us */
export default function AboutPage() {
  const directionsHref =
    SHOP_MAP.directionsUrl || `${SITE_PAGES.aboutUs.href}#map`;

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 pt-4 pb-10">
      <BentoGrid>
        <BentoTile
          tone="ink"
          as="section"
          className="col-span-2 justify-end md:col-span-4 md:row-span-2"
        >
          <h1 className="font-display max-w-[18ch] text-4xl leading-[1.05] text-balance md:text-5xl">
            {ABOUT_INTRO.headline}
          </h1>
          <div className="mt-4 max-w-[52ch] space-y-3 text-white/80">
            {ABOUT_INTRO.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </BentoTile>

        <BentoTile as="section" className="col-span-2 gap-3 md:row-span-2">
          <h2 className="font-display text-xl">What we do</h2>
          <ul className="space-y-3">
            {ABOUT_SERVICES.map((service) => (
              <li key={service.label} className="flex items-center gap-3">
                <span className="bg-blush grid size-9 shrink-0 place-items-center rounded-full">
                  <Icon name={service.iconName} />
                </span>
                {service.label}
              </li>
            ))}
          </ul>
        </BentoTile>
      </BentoGrid>

      <section aria-labelledby="facilities-heading" className="space-y-4">
        <h2 id="facilities-heading" className="font-display text-2xl">
          Our facilities
        </h2>
        <BentoGrid>
          {FACILITIES.map((facility, position) => (
            <FacilityTile
              key={facility.title}
              facility={facility}
              className={
                position === 0
                  ? "col-span-2 md:col-span-2"
                  : "col-span-1 md:col-span-2"
              }
            />
          ))}
        </BentoGrid>
      </section>

      <section aria-labelledby="how-we-work-heading" className="space-y-4">
        <h2 id="how-we-work-heading" className="font-display text-2xl">
          How we work
        </h2>
        <BentoGrid>
          <BentoTile tone="blush" className="col-span-2 md:col-span-6">
            <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_WE_WORK.map((step, position) => (
                <li key={step.title} className="space-y-2">
                  <span className="bg-primary grid size-8 place-items-center rounded-full text-sm font-semibold text-white">
                    {position + 1}
                  </span>
                  <h3 className="font-display text-lg leading-tight">
                    {step.title}
                  </h3>
                  <p className="text-base-content/70 text-sm">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </BentoTile>
        </BentoGrid>
      </section>

      <section aria-labelledby="find-us-heading" className="space-y-4">
        <h2 id="find-us-heading" className="font-display text-2xl">
          Find us
        </h2>
        <BentoGrid>
          <MapTile className="col-span-2 md:col-span-4 md:row-span-2" />

          <BentoTile
            tone="ink"
            as="section"
            className="col-span-2 justify-between gap-4"
          >
            <div className="space-y-3">
              <h3 className="font-display text-xl">Visit the shop</h3>
              <address className="space-y-0.5 text-white/80 not-italic">
                {SHOP_CONTACT.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
              <dl className="space-y-0.5 text-sm text-white/80">
                {SHOP_CONTACT.openingHours.map((entry) => (
                  <div key={entry.days}>
                    <dt className="inline">{entry.days}: </dt>
                    <dd className="inline">{entry.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <a
              href={directionsHref}
              target={SHOP_MAP.directionsUrl ? "_blank" : undefined}
              rel={SHOP_MAP.directionsUrl ? "noopener" : undefined}
              className="btn btn-primary btn-lg rounded-xl"
            >
              Get directions
            </a>
          </BentoTile>

          <BentoTile
            tone="red"
            href={SITE_PAGES.contactUs.href}
            className="col-span-2 justify-end"
          >
            <TileArrow />
            <span className="font-display block text-xl leading-tight">
              Have a question?
            </span>
            <span className="mt-1 block text-white/80">
              Call or message us.
            </span>
          </BentoTile>
        </BentoGrid>
      </section>
    </main>
  );
}
