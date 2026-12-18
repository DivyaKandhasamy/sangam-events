import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhatsAppButton from "@/components/WhatsAppButton";
import { business, SITE_URL } from "@/data/business";

const Services = dynamic(() => import("@/components/Services"));
const Gallery = dynamic(() => import("@/components/Gallery"));
const VideoShowcase = dynamic(() => import("@/components/VideoShowcase"));
const WhyChooseUs = dynamic(() => import("@/components/WhyChooseUs"));
const ContactCTA = dynamic(() => import("@/components/ContactCTA"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Page() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    url: SITE_URL,
    telephone: business.phoneInternational,
    address: {
      "@type": "PostalAddress",
      ...business.address,
    },
    areaServed: business.areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Event Services",
      itemListElement: business.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SmoothScroll>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Gallery />
          <VideoShowcase />
          <WhyChooseUs />
          <ContactCTA />
        </main>
        <Footer />
        <WhatsAppButton />
      </SmoothScroll>
    </>
  );
}
