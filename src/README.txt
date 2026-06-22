ANIMATION EMBED — Setup Instructions
=====================================

This folder contains a self-contained animation that can be embedded in
Webflow (or any website) using iframes. The animation has two halves —
a phone checkout mockup (left) and a dashboard (right) — that can be
positioned independently.


FOLDER CONTENTS
---------------
  animation-embed.html   The animation (single file, all code inline)
  images/                Profile photos used by the animation
    profile-1.png
    profile-2.png
    profile-3.png
    profile-4.png
  README.txt             This file


HOSTING
-------
Upload the ENTIRE folder (including the images/ subfolder) to any static
file host. The folder structure must be preserved so the HTML can find
the images at  images/profile-*.png  relative to itself.

Options:
  - Netlify Drop  (drag & drop at https://app.netlify.com/drop)
  - AWS S3 / CloudFront
  - Vercel (static deploy)
  - Any CDN or static host

After uploading, note the URL where animation-embed.html is accessible.
For example:  https://your-site.netlify.app/animation-embed.html


EMBEDDING IN WEBFLOW
--------------------
Use Webflow's "Embed" element (custom code block) in the Designer.
Add two separate embeds — one for the left side, one for the right:

  <!-- LEFT SIDE: phone checkout mockup -->
  <iframe
    src="https://YOUR-HOST/animation-embed.html?side=left"
    style="border:none; width:100%; height:650px;"
    loading="lazy"
  ></iframe>

  <!-- RIGHT SIDE: dashboard cards -->
  <iframe
    src="https://YOUR-HOST/animation-embed.html?side=right"
    style="border:none; width:100%; height:650px;"
    loading="lazy"
  ></iframe>

Replace YOUR-HOST with your actual hosting URL.

Both iframes automatically stay in sync — they use wall-clock time to
compute the animation frame, so they always show the exact same moment
regardless of when they loaded. No extra setup needed.


URL PARAMETERS
--------------
  ?side=left        Show only the phone mockup (left half)
  ?side=right       Show only the dashboard cards (right half)
  ?side=both        Show the full animation side-by-side (default)
  ?bg=transparent   Make the background transparent so it blends into
                    the page. Default background is #010d15 (dark navy).
  ?bg=#FF0000       Use any CSS color value for the background.

Parameters can be combined:
  animation-embed.html?side=left&bg=transparent


PREVIEW
-------
To preview locally, just open animation-embed.html in a web browser.
It loads React, Tailwind CSS, and Babel from CDNs, so an internet
connection is required.

To verify sync: open two browser tabs — one with ?side=left and one
with ?side=right — and place them side by side. They will be on the
exact same animation frame.


SIZING TIPS
-----------
Each side is roughly 414px wide. Suggested iframe dimensions:
  - Left side:  min-width 450px, height 650px
  - Right side: min-width 450px, height 650px

The content is centered within the iframe, so wider iframes are fine.
Adjust height as needed for your layout.
