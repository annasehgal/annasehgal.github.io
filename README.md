# Anna Sehgal

Interactive terminal portfolio for GitHub Pages. Static HTML, CSS, and JavaScript; no build step.

Run `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://localhost:8000.

The ASCII A stays in the header. Use `ls`, then click `me.png` (or run `cat me.png` / `open me.png`) to view the portrait. The image is served from `assets/me.png` and must be included in the published site.

View the virtual filesystem in `index.html` to view portfolio content. No CV download is included in this page for now since I prefer to keep it private.

## Domain and hosting

- The portfolio is served at [annasehgal.com](https://annasehgal.com). The original `annasehgal.github.io` address and `www.annasehgal.com` both reach the same HTTPS site.
- GitHub Pages publishes from `main`. The `CNAME` file sets the custom domain, and GitHub Pages enforces HTTPS.
- Cloudflare manages DNS, proxies web traffic, and caches static assets. DNSSEC is enabled, and the domain is verified in GitHub Pages.
- `robots.txt` points crawlers to `sitemap.xml`, which lists the homepage, academic page, and developer page under `https://annasehgal.com`.
