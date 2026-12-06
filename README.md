# Anna Sehgal

Personal portfolio with an interactive terminal homepage and separate Academic and Developer views. GitHub Pages uses Jekyll to render the Markdown pages.

To preview the terminal homepage locally, run `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://localhost:8000.

The terminal header’s ASCII A uses five colors from the [Okabe–Ito palette](https://jfly.uni-koeln.de/color/).

Use `ls`, then select `me.png` for the original portrait or `me-ascii.txt` for the ASCII version generated from it. You can also run `cat me.png` or `cat me-ascii.txt`. The original photo is served from `assets/me.png`.

The virtual filesystem and its portfolio content live in `assets/js/terminal.js`. I keep my CV private.

## Domain and hosting

- The portfolio is served at [annasehgal.com](https://annasehgal.com). The original `annasehgal.github.io` address and `www.annasehgal.com` both reach the same HTTPS site.
- GitHub Pages publishes from `main`. The `CNAME` file sets the custom domain, and GitHub Pages enforces HTTPS.
- Cloudflare manages DNS, proxies web traffic, and caches static assets. DNSSEC is enabled, and the domain is verified in GitHub Pages.
- `robots.txt` points crawlers to `sitemap.xml`, which lists the homepage, academic page, and developer page under `https://annasehgal.com`.

### Content Security Policy trial

In Cloudflare, create a [Response Header Transform Rule](https://developers.cloudflare.com/rules/transform/response-header-modification/create-dashboard/) for `http.host eq "annasehgal.com"`. Use **Set static** with the header name `Content-Security-Policy-Report-Only` and this value:

```text
default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
```

Deploy the site changes before testing the rule. Confirm the header is present on the live homepage, then check the browser console while trying `help`, `ls`, and `cat me.png` and visiting the Developer, Academic, and 404 pages. Use the browser console for this trial. The rule has no reporting endpoint.

## License

The original site code is licensed under the [MIT License](LICENSE). The license excludes portfolio text and personal photos, including when embedded in the site code. Third-party materials remain under their own licenses.

## To-do

- [ ] Add a functional browser test for the `help` command and navigation alignment across all three views.
- [ ] Run the browser test in GitHub Actions on pull requests.
- [ ] Practice networking basics by checking the site's DNS with `dig` and inspecting HTTPS redirects and headers with `curl`.
- [ ] Add short write-ups for selected projects.
- [ ] Add a Recent Updates section for project releases and research milestones.
- [ ] Add a blog for occasional technical notes.
- [ ] Fix ASCII but its fine for now
