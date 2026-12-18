const phoneDigits = "7483458246";

export const SITE_URL = "https://your-domain.com"; // TODO: replace with the live domain

export const business = {
  name: "sangam events & weddings",
  tagline: "Creating beautiful moments, designed to be remembered.",
  location: "Mysore, Karnataka, India",
  phoneDisplay: phoneDigits,
  phoneHref: `tel:${phoneDigits}`,
  phoneInternational: `+91${phoneDigits}`,
  address: {
    addressLocality: "Mysore",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  areaServed: "Mysore",
  whatsappHref: "https://wa.me/917483458246",
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
  services: ["Decor", "Furniture", "Sounds & Lightings"],
};
