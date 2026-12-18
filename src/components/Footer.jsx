"use client";

import { business } from "@/data/business";
import { scrollToSection } from "@/hooks/scrollToSection";

const linkClass = "text-ivory/75 transition-colors duration-300 hover:text-gold-soft";

export default function Footer() {
  return (
    <footer className="bg-night px-6 pt-20 pb-10 text-ivory md:px-10">
      <div className="mx-auto grid max-w-[1180px] gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="text-3xl font-semibold tracking-tight">{business.name}</p>
          <p className="mt-4 max-w-xs text-sm text-ivory/70">{business.tagline}</p>
          <a
            href="https://www.instagram.com/sangam_events_weddings?utm_source=ig_web_button_share_sheet&knvt=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            aria-label="sangam events & weddings on Instagram"
            className="mt-5 inline-flex text-ivory/75 transition-colors duration-300 hover:text-gold-soft"
          >
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>

        <div>
          <h4 className="eyebrow !text-gold">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {business.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={linkClass}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow !text-gold">Services</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {business.services.map((service) => (
              <li key={service}>
                <a
                  href="#services"
                  className={linkClass}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#services");
                  }}
                >
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow !text-gold">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="text-ivory/75">{business.location}</li>
            <li>
              <a href={business.phoneHref} className={linkClass}>{business.phoneDisplay}</a>
            </li>
            <li>
              <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1180px] flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© sangam events & weddings. All rights reserved.</p>
        <p>
          Made with <span aria-label="love">❤️</span> by{" "}
          <a
            href="https://www.linkedin.com/in/divya-kandhasamy/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory/80 underline decoration-gold/60 underline-offset-4 transition-colors duration-300 hover:text-gold-soft"
          >
            Divya Kandhasamy
          </a>
        </p>
      </div>
    </footer>
  );
}
