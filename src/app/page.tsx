import { Fragment } from "react";
import Image from "next/image";
import { Motion } from "@/components/motion";
import { ClayPot, FlowerIcon, PotIcon, SunStar, WingedHeart } from "@/components/stickers";
import { groupedHours } from "@/lib/hours";
import { popularItems, restaurant } from "@/lib/restaurant";

// Homepage, direction 1 "Paraíso" (design/mockups-v2/boards/Paraiso.dc.html).

const display = "font-display uppercase";
const button =
  "inline-block rounded-lg px-6 py-3.5 font-semibold uppercase no-underline transition-opacity hover:opacity-90";
const outlineButton =
  "inline-block rounded-lg border-2 px-[22px] py-3 font-semibold uppercase no-underline";

const tickerItems = [
  "Open late Friday and Saturday, until 2 am",
  "Closed Mondays",
  "Pickup and delivery online",
];

// Manifesto split into words so they can reveal one by one; "flower" and "pot" are icons.
const manifesto = [
  ..."A little Colombian kitchen".split(" "),
  "flower",
  ..."in Pullman. Here nobody leaves hungry".split(" "),
  "pot",
  ..."Abuelita won’t allow it.".split(" "),
];

const tilts = ["-rotate-2", "rotate-[1.5deg]", "-rotate-1"];

function price(value?: number) {
  return value === undefined ? null : `$${value.toFixed(2)}`;
}

export default function Home() {
  const { address, phone } = restaurant;
  const featured = popularItems.filter((item) => item.image);
  const more = popularItems.filter((item) => !item.image);
  const social = Object.entries(restaurant.social);

  return (
    <Motion>
      <header data-hero-fade="header" className="px-[4%] py-[18px]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-8 gap-y-3.5">
          <a href="#top" className="flex min-w-[220px] flex-1 items-center gap-3 no-underline">
            <Image src="/images/logo.png" alt="" width={62} height={62} priority />
            <span className={`${display} text-[26px] font-extrabold leading-none text-chile`}>
              Mi Rinconcito
              <br />
              Colombiano
            </span>
          </a>
          <nav aria-label="Main" className="flex flex-wrap gap-x-7 gap-y-1.5 text-[17px] font-semibold uppercase">
            <a href="#carta" className="no-underline hover:text-chile">La carta</a>
            <a href="#abuelita" className="no-underline hover:text-chile">Abuelita</a>
            <a href="#visita" className="no-underline hover:text-chile">Hours and visit</a>
          </nav>
          <div className="flex flex-wrap gap-2.5">
            <a href={restaurant.orderOnlineUrl} className={`${button} bg-chile text-white`}>
              Order online
            </a>
            <a href={`tel:${phone.tel}`} className={`${outlineButton} border-ink hover:text-chile`}>
              Call
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="px-[4%] pt-10 pb-7">
          <div className="relative mx-auto max-w-[1240px]">
            <h1 className={`${display} m-0 text-center text-[clamp(72px,15vw,210px)] font-black leading-[0.9]`}>
              <span data-hero-line className="block">Abuelita’s</span>
              <span data-hero-line className="block">Paraíso</span>
            </h1>
            <p data-hero-fade="kicker" className="mt-[18px] border-t-2 border-dashed border-ink pt-2.5 text-center text-[22px] font-semibold uppercase">
              Colombian kitchen · {address.city}, {address.state}
            </p>

            {/* Hero stickers, hidden on phones where they would cover the headline. */}
            <div className="max-md:hidden">
              <WingedHeart data-sticker="1.4" className="sticker absolute left-[6%] -top-[26px] w-[130px] -rotate-12" />
              <SunStar data-sticker="0.6" className="sticker absolute left-[47%] top-[38%] w-24 rotate-[8deg]" />
              <ClayPot data-sticker="1" className="sticker absolute right-[18%] -top-[30px] w-[104px] rotate-[10deg]" />
              <Image
                data-sticker="1.8"
                src="/images/logo.png"
                alt=""
                width={150}
                height={150}
                className="sticker absolute right-[3%] bottom-[60px] -rotate-[7deg]"
              />
            </div>
          </div>
        </section>

        {/* The photo is square, so it sits in a framed card instead of a full-bleed
            strip, which cropped it down to a close-up of the broth. */}
        <div className="px-[4%] pt-4 pb-16 sm:pb-20">
          <div data-hero-photo className="mx-auto max-w-[1100px] -rotate-1">
            <div className="sticker relative aspect-[4/3] overflow-hidden border-[10px] border-white bg-white sm:aspect-[16/9]">
              <div data-hero-photo-img className="absolute inset-0">
                <Image
                  src="/images/sancocho.jpg"
                  alt="Sancocho, rice, avocado and chicken spread across the table"
                  fill
                  sizes="(min-width: 1200px) 1100px, 92vw"
                  className="object-cover object-[50%_58%]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        <div className={`${display} overflow-hidden bg-sun py-2.5 text-[22px] font-extrabold`}>
          <div data-ticker className="flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0">
                {tickerItems.map((item) => (
                  <span key={item} className="whitespace-nowrap pr-12">{item}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="abuelita" className="bg-chile px-[4%] py-[110px] text-paper">
          <div className="mx-auto max-w-[1180px] text-center">
            <WingedHeart data-heart outline className="mx-auto mb-6 w-[120px]" />
            <p data-words className={`${display} m-0 text-[clamp(38px,5.4vw,70px)] font-extrabold leading-[1.08]`}>
              {manifesto.map((token, i) => (
                <Fragment key={i}>
                  <span className="inline-block">
                    {token === "flower" ? (
                      <FlowerIcon className="inline size-[0.9em] align-[-0.1em]" />
                    ) : token === "pot" ? (
                      <PotIcon className="inline size-[0.9em] align-[-0.1em]" />
                    ) : (
                      token
                    )}
                  </span>{" "}
                </Fragment>
              ))}
            </p>
            {/* TODO: Abuelita's story from the owner. */}
            <p className="mx-auto mt-10 max-w-[34em] text-xl text-blush">
              [Abuelita’s story in two lines: where she learned to cook and how she came to Pullman.]
            </p>
          </div>
        </section>

        <section id="carta" className="px-[4%] py-[100px]">
          <div className="mx-auto max-w-[1240px]">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-2 border-dashed border-ink pb-3.5">
              <h2 className={`${display} m-0 text-[clamp(64px,10vw,96px)] font-black leading-[0.9]`}>La carta</h2>
              <a href={restaurant.orderOnlineUrl} className="font-semibold uppercase underline hover:text-chile">
                See the whole menu
              </a>
            </div>

            <div data-cards className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-10 gap-y-12">
              {featured.map((item, i) => (
                <figure key={item.name} className="m-0 min-w-0">
                  <Image
                    src={item.image!.src}
                    alt={item.image!.alt}
                    width={600}
                    height={600}
                    sizes="(min-width: 1100px) 400px, (min-width: 700px) 50vw, 100vw"
                    className={`sticker block aspect-square w-full border-8 border-white object-cover transition-transform duration-300 ease-out hover:rotate-0 hover:scale-[1.03] ${tilts[i % tilts.length]}`}
                  />
                  <figcaption className={`${display} mt-[18px] flex justify-between gap-3 text-[32px] font-extrabold leading-[1.05]`}>
                    <span>{item.name}</span>
                    {item.price !== undefined && <span className="text-chile">{price(item.price)}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>

            <ul data-rise className={`${display} mt-12 flex list-none flex-wrap gap-x-12 gap-y-3 p-0 text-[28px] font-extrabold`}>
              {more.map((item) => (
                <li key={item.name}>
                  {item.name} {item.price !== undefined && <span className="text-chile">{price(item.price)}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="visita" className="bg-ink px-[4%] py-[100px] text-cream">
          <div className="mx-auto flex max-w-[1240px] flex-wrap gap-14">
            <div className="min-w-0 flex-[1_1_420px]">
              <h2 className={`${display} mb-8 text-[clamp(64px,10vw,96px)] font-black leading-[0.9] text-sun`}>
                Prográmate
              </h2>
              <dl data-rise className={`${display} m-0 text-[clamp(24px,6.4vw,34px)] font-extrabold leading-[1.25]`}>
                {groupedHours().map((group) => (
                  <div
                    key={group.label}
                    className={!group.open ? "text-stone" : group.late ? "text-sun" : undefined}
                  >
                    <dt className="inline">{group.label}</dt> ·{" "}
                    <dd className="m-0 inline whitespace-nowrap">
                      {group.open ? `${group.open} to ${group.close}` : "resting"}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col justify-end gap-5">
              <address className={`${display} m-0 text-[clamp(28px,7.4vw,40px)] font-extrabold not-italic leading-[1.05]`}>
                {address.street}
                <br />
                {address.city}, {address.state} {address.zip}
              </address>
              <p className="m-0 text-xl">
                <a href={`tel:${phone.tel}`} className="font-semibold text-cream underline hover:text-sun">
                  {phone.display}
                </a>
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={restaurant.orderOnlineUrl} className={`${button} bg-chile text-white`}>
                  Order online
                </a>
                <a href={restaurant.mapsUrl} className={`${outlineButton} border-cream text-cream hover:text-sun`}>
                  Directions
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-[4%] py-9">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-10 gap-y-[18px]">
          <span className="flex items-center gap-3.5">
            <Image src="/images/logo.png" alt="" width={56} height={56} />
            <span className={`${display} text-[clamp(26px,7vw,32px)] font-extrabold leading-[1.05] text-chile`}>{restaurant.slogan}</span>
          </span>
          {social.length > 0 && (
            <nav aria-label="Social" className="flex gap-[26px] font-semibold uppercase">
              {social.map(([name, url]) => (
                <a key={name} href={url} className="underline hover:text-chile">{name}</a>
              ))}
            </nav>
          )}
        </div>
      </footer>
    </Motion>
  );
}
