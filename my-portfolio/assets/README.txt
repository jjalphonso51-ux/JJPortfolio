ASSETS FOLDER
=============
Put your real media here, then update the references noted below.

assets/videos/
  hero-loop.mp4          → background loop for the hero section (15-25s, muted, no dialogue)
  {project}-loop.mp4      → silent hover-preview clip for each Film grid card (3-6s)
  {campaign}-reel.mp4     → the actual delivered vertical Reel/TikTok for each social case study

assets/images/
  {project}-poster.jpg    → poster frame shown before hover video loads
  {project}-bts-1.jpg ...  → behind-the-scenes stills for each film case study
  moodboard-*.jpg          → reference stills for the Creative Playground moodboard tab

WHERE TO WIRE THESE IN
-----------------------
Open index.html and script.js and search for "thumb" / "grad" — the film and social
cards currently render CSS gradient placeholders (e.g. background:linear-gradient(...)).
Replace each placeholder div with a real <video> or <img> tag pointing at assets/, for example:

  <div class="thumb">
    <video muted loop playsInline preload="none" poster="assets/images/concrete-roots-poster.jpg">
      <source src="assets/videos/concrete-roots-loop.mp4" type="video/mp4">
    </video>
  </div>

For the hero section background, add inside <section id="hero"> (before .grain):

  <video autoplay muted loop playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35;">
    <source src="assets/videos/hero-loop.mp4" type="video/mp4">
  </video>

Keep videos compressed (H.264, target under ~8MB for the hero loop) so the page still loads fast.
