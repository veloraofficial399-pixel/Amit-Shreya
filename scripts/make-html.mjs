// Writes index.html, bride/index.html and groom/index.html with per-side link-preview tags.
import { writeFileSync, mkdirSync } from 'node:fs'
const HOST = 'https://amit-shreya.velorain.workers.dev'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const sides = {
  bride: {
    title: 'Shreya & Amit — Wedding Invitation',
    desc: 'The Kashyap family invites you to the wedding of Shreya & Amit · Mehendi 14 Feb · Haldi 15 Feb · Wedding Tuesday, 16 February 2027, 8 PM · Nirmal Resort, Bareilly',
    img: 'og-bride-v3.jpg',
  },
  groom: {
    title: 'Amit & Shreya — Wedding Invitation',
    desc: 'The Sharma family invites you to the wedding of Amit & Shreya · Tuesday, 16 February 2027 · Dinner Friday, 19 February 2027, 7 PM · Kamla Sheesh Mehal, Nagbani',
    img: 'og-groom-v3.jpg',
  },
}
const page = (s, path) => `<!doctype html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#efe4d6" />
    <title>${esc(s.title)}</title>
    <meta name="description" content="${esc(s.desc)}" />
    <link rel="preload" as="image" href="/images/amit-shreya/envelope.webp" fetchpriority="high" />
    <link rel="preload" as="image" href="/images/amit-shreya/reveal-plain.webp" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Velora Invitations" />
    <meta property="og:url" content="${HOST}${path}" />
    <meta property="og:title" content="${esc(s.title)}" />
    <meta property="og:description" content="${esc(s.desc)}" />
    <meta property="og:image" content="${HOST}/${s.img}" />
    <meta property="og:image:secure_url" content="${HOST}/${s.img}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(s.title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(s.title)}" />
    <meta name="twitter:description" content="${esc(s.desc)}" />
    <meta name="twitter:image" content="${HOST}/${s.img}" />
    <meta name="robots" content="noindex, nofollow" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Pinyon+Script&family=Petit+Formal+Script&family=Noto+Serif+Devanagari:wght@400;500&display=swap" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`
writeFileSync('index.html', page(sides.bride, '/bride'))
for (const k of ['bride', 'groom']) {
  mkdirSync(k, { recursive: true })
  writeFileSync(`${k}/index.html`, page(sides[k], `/${k}`))
}
console.log('ok')
