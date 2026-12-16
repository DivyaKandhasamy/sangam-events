/*
 * Temporary media. Every image and video used on the site is listed here.
 * Replace the values with real Sangam Events files (e.g. "/media/hero.mp4")
 * and nothing else needs to change. These are placeholder stock assets,
 * not Sangam Events projects.
 */
const unsplash = (id, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

export const media = {
  heroVideo: "../media/hero-1.mp4",
  heroFallback: unsplash("photo-1519741497674-611481863552", 2000),
  lighting: "../media/service-4.jpg",
  decor: "../media/service-1.jpg",
  furniture: "../media/service-2.jpg",
  sounds: "../media/service-3.jpg",
  // Before / after decoration videos. Leave empty until real clips are added,
  // e.g. "/media/before.mp4" and "/media/after.mp4" (same length works best).
  beforeAfter: {
    before: "",
    after: "",
    beforePoster: "",
    afterPoster: "",
  },
  heroStrip: [
    "../media/service-1.jpg",
    "../media/service-2.jpg",
    "../media/service-3.jpg",
    "../media/service-4.jpg",
  ],
  gallery: [
    { src: "../media/img1.jpg", alt: "Wedding stage with floral decor", ratio: "wide" },
    { src: "../media/img2.jpg", alt: "Elegant table styling with candles", ratio: "portrait" },
    { src: "../media/img3.jpg", alt: "Floral arch at an outdoor celebration", ratio: "portrait" },
    { src: "../media/img4.jpg", alt: "Venue lit with warm ambient light", ratio: "wide" },
    { src: "../media/img5.jpg", alt: "Reception seating arrangement", ratio: "portrait" },
    { src: "../media/img6.jpg", alt: "Banquet hall with styled furniture", ratio: "wide" },
  ],
};
