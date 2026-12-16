"use client";

import { business } from "@/data/business";
import { scrollToSection } from "@/hooks/scrollToSection";

const linkClass = "text-ivory/75 transition-colors duration-300 hover:text-gold-soft";

export default function Footer() {
  return (
    <footer className="bg-night px-6 pt-20 pb-10 text-ivory md:px-10">
      <div className="mx-auto grid max-w-[1180px] gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl">{business.name}</p>
          <p className="mt-4 max-w-xs text-sm text-ivory/70">{business.tagline}</p>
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
              <span className={linkClass}>WhatsApp</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1180px] flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© Sangam Events. All rights reserved.</p>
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
