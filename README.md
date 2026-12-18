# sangam events & weddings website

Next.js 15 + Tailwind 4 + GSAP/ScrollTrigger + Lenis.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Replace temporary media
Everything lives in `src/data/media.js`. Put real files in `public/media/` and point the entries at
`/media/your-file.jpg`. Set `heroVideo` to e.g. `/media/hero-event.mp4` to enable the hero video
(it falls back to `heroFallback` if empty or failing).

## Business details
Phone, WhatsApp link, nav and services are in `src/data/business.js`.
