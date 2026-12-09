import Link from "next/link";
import {
  FiInstagram,
  FiTwitter,
  FiFacebook,
  FiArrowRight,
  FiMapPin,
  FiPhone,
  FiMail,
} from "react-icons/fi";

const socials = [
  { label: "Instagram", href: "#", icon: FiInstagram },
  { label: "Twitter", href: "#", icon: FiTwitter },
  { label: "Facebook", href: "#", icon: FiFacebook },
];

const linkGroups = [
  {
    title: "Explore",
    links: [
      { label: "Menu", href: "/menu" },
      { label: "Categories", href: "/menu?category=all" },
      { label: "Top Dishes", href: "/#top-dishes" },
      { label: "Offers", href: "/offers" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-border bg-white">
      {/* Decorative accent line */}
      <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-primary to-transparent" />

      {/* Soft background glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative px-6 pb-8 pt-14 md:px-16 lg:px-24 xl:px-32">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight text-text"
            >
              Next<span className="text-primary">Food</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Fresh, flavourful meals made with love and delivered to your door.
              Good food, made simple.
            </p>

            {/* Socials */}
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-text transition duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white hover:shadow-md"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Link groups */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-text">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center text-sm text-muted transition hover:text-primary"
                      >
                        <span className="mr-0 inline-block w-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:mr-1.5 group-hover:w-3 group-hover:opacity-100">
                          <FiArrowRight size={12} />
                        </span>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter + contact */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text">
              Stay in the loop
            </h3>
            <p className="mt-4 text-sm text-muted">
              Get weekly deals and new dishes straight to your inbox.
            </p>

            <form className="mt-4 flex overflow-hidden rounded-full border border-border bg-white transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
              <input
                type="email"
                required
                placeholder="Your email"
                aria-label="Email address"
                className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-text outline-none placeholder:text-muted"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="m-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-hover"
              >
                <FiArrowRight size={16} />
              </button>
            </form>

            <ul className="mt-6 space-y-3 text-sm text-muted">
              <li className="flex items-center gap-3">
                <FiMapPin className="shrink-0 text-primary" size={16} />
                123 Foodie Street, Durban
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="shrink-0 text-primary" size={16} />
                +27 12 345 6789
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="shrink-0 text-primary" size={16} />
                hello@nextfood.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} NextFood. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/terms" className="transition hover:text-primary">
              Terms
            </Link>
            <Link href="/privacy" className="transition hover:text-primary">
              Privacy
            </Link>
            <Link href="/cookies" className="transition hover:text-primary">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
