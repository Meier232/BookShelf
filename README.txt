My Bookshelf (installable PWA)

1. Host this folder on any free HTTPS static host (a PWA will not install from a local file):
   - Netlify: app.netlify.com/drop, then drag the bookshelf-pwa folder in.
   - GitHub Pages or Cloudflare Pages also work: upload these files to a repo and enable Pages.
2. iPhone: open the link in Safari, tap Share, then Add to Home Screen.
   Android/Chrome: menu, then Install app.
3. After the first load it works offline. Your books are saved on the device only.

When you change any file, bump CACHE ("bookshelf-v1") in sw.js so installed copies update.
