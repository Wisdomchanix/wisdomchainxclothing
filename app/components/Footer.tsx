import Link from "next/link";
import { ReactNode } from "react";

type LinkItem = {
  label: string;
  href: string;
};

type SocialItem = {
  label: string;
  href: string;
  icon: ReactNode;
};

// ---------------- ICONS ----------------

const InstagramIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect
      x="2"
      y="2"
      width="20"
      height="20"
      rx="5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

const PinterestIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const MailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect
      x="2"
      y="4"
      width="20"
      height="16"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path
      d="M5 12h14m-7-7 7 7-7 7"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

// ---------------- DATA ----------------

const shop = [
  "New Arrivals",
  "Collection",
  "Clothing",
  "Accessories",
  "Lookbook",
];

const company = [
  "About Us",
  "Our Story",
  "Careers",
  "Sustainability",
  "Journal",
];

const service = [
  "FAQ",
  "Shipping",
  "Returns",
  "Terms",
  "Contact",
];

const socials: SocialItem[] = [
  { label: "Instagram", href: "#", icon: <InstagramIcon /> },
  { label: "Facebook", href: "#", icon: <FacebookIcon /> },
  { label: "Pinterest", href: "#", icon: <PinterestIcon /> },
  { label: "Mail", href: "#", icon: <MailIcon /> },
];

function FooterLinks({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h4 className="mb-6 text-[11px] uppercase tracking-[0.22em] text-[#B8A97A]">
        {title}
      </h4>

      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item}>
            <Link
              href="#"
              className="text-[14px] hover:opacity-60 transition"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------- FOOTER ----------------

export default function Footer() {
  return (
    <footer>

      {/* TOP */}

      <section className="bg-white py-20 text-black">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto]
              gap-x-14
              gap-y-14
            "
          >

            {/* CONNECT */}

            <div className="max-w-[360px]">

              <p className="uppercase tracking-[0.22em] text-[11px] text-[#B8A97A] mb-6">
                Connect
              </p>

              <p className="text-sm leading-7 mb-10">
                Sign up for updates on new collections,
                exclusive offers and more.
              </p>

              <div className="flex items-center border-b pb-3">

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="
                    flex-1
                    bg-transparent
                    outline-none
                    text-sm
                  "
                />

                <button className="pl-4">
                  <ArrowIcon />
                </button>

              </div>

            </div>

            <FooterLinks title="Shop" items={shop} />

            <FooterLinks title="Company" items={company} />

            <FooterLinks title="Customer Service" items={service} />

            {/* SOCIALS */}

            <div>

              <p className="uppercase text-[11px] mb-6 tracking-[0.22em] text-[#B8A97A]">
                Follow Us
              </p>

              <div className="flex gap-5 flex-wrap">

                {socials.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="hover:opacity-60 transition"
                  >
                    {item.icon}
                  </Link>
                ))}

              </div>

            </div>

          </div>

          <div className="border-t mt-16" />

        </div>

      </section>

      {/* BOTTOM */}

      <section className="bg-green">

        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-8">

          <div
            className="
              flex
              flex-col
              md:flex-row
              items-center
              justify-between
              gap-6
            "
          >

            <p className="text-[#B8A97A] text-xs text-center">
              © 2026 Wisdom Chainx. All Rights Reserved.
            </p>

            <div className="flex flex-wrap gap-5 justify-center">

              {[
                "Privacy Policy",
                "Cookie Policy",
                "Site Map",
              ].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-[#B8A9] text-xs"
                >
                  {item}
                </Link>
              ))}

            </div>

          </div>

        </div>

        {/* BRAND */}

        <div className="overflow-hidden pb-8">

          <h1
            className="
              text-center
              text-[#F5F1E8]
              uppercase
              whitespace-nowrap
              font-serif
              leading-[0.9]
              tracking-[-0.07em]
            "
            style={{
              fontSize: "clamp(1.8rem, 8vw, 10rem)",
              fontFamily: "Georgia, serif",
            }}
          >
            WISDOM CHAINX
          </h1>

          <div
            className="
              mt-6
              h-px
              w-full
              bg-gradient-to-r
              from-transparent
              via-[#B8A97A]
              to-transparent
              opacity-40
            "
          />

        </div>

      </section>

    </footer>
  );
}