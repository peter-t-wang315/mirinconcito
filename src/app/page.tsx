import { popularItems, restaurant } from "@/lib/restaurant";

// Placeholder homepage: lays out the sections the real design will fill in.
export default function Home() {
  const { address, phone } = restaurant;

  return (
    <main className="min-h-screen">
      <header className="bg-brand-blue text-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h1 className="text-4xl font-bold sm:text-5xl">{restaurant.name}</h1>
          <p className="mt-3 text-lg text-brand-yellow">{restaurant.tagline}</p>
          <a
            href={restaurant.orderOnlineUrl}
            className="mt-8 inline-block rounded-full bg-brand-red px-6 py-3 font-semibold hover:opacity-90"
          >
            Order Online
          </a>
        </div>
      </header>

      <section id="menu" className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="text-2xl font-bold">Popular Items</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {popularItems.map((item) => (
            <li key={item.name} className="rounded-lg border border-black/10 p-4">
              <div className="flex justify-between gap-2 font-semibold">
                <span>{item.name}</span>
                <span>${item.price.toFixed(2)}</span>
              </div>
              {item.description && (
                <p className="mt-1 text-sm text-black/60">{item.description}</p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section id="location" className="mx-auto grid max-w-5xl gap-10 px-6 py-12 sm:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">Visit Us</h2>
          <address className="mt-4 not-italic">
            {address.street}
            <br />
            {address.city}, {address.state} {address.zip}
          </address>
          <a href={`tel:${phone.tel}`} className="mt-2 inline-block text-brand-blue underline">
            {phone.display}
          </a>
        </div>
        <div>
          <h2 className="text-2xl font-bold">Hours</h2>
          <dl className="mt-4 space-y-1">
            {restaurant.hours.map(({ day, open, close }) => (
              <div key={day} className="flex justify-between">
                <dt>{day}</dt>
                <dd>{open ? `${open} – ${close}` : "Closed"}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <footer className="border-t border-black/10 py-6 text-center text-sm text-black/60">
        © {new Date().getFullYear()} {restaurant.name}
      </footer>
    </main>
  );
}
