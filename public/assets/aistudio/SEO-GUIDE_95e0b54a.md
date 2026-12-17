# CBR TV website – publish on GitHub Pages and get found on Google

## 1. Publish on GitHub Pages with cbrtvplayer.com
1. On github.com click **New repository**, name it (for example `cbrtvplayer`), **Public**, create it.
2. Click **uploading an existing file** and drag in **everything inside the `site` folder** (not the folder itself): `index.html`, `editor.html`, `contact.html`, `img/`, `contact.js`, `CNAME`, `robots.txt`, `sitemap.xml`, icons, `.nojekyll`. Commit.
   - `CNAME` and `.nojekyll` are small hidden-style files; make sure they are in the repo. `CNAME` must contain exactly `cbrtvplayer.com`.
3. **Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save.**
4. **Settings → Pages → Custom domain**: enter `cbrtvplayer.com`, Save. When the green check appears, tick **Enforce HTTPS**.

## 2. DNS at Namecheap (Domain List → Manage → Advanced DNS)
Delete the default parking records, then add:

| Type | Host | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | YOURGITHUBNAME.github.io. |

Optional IPv6 (AAAA, host @): 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153.
DNS can take from a few minutes up to a few hours. GitHub then redirects `www.cbrtvplayer.com` to `cbrtvplayer.com`, and the site's canonical address is `https://cbrtvplayer.com/` (already set in every page, the sitemap and robots.txt).
Your Xtream server on cbrtv.com is not touched by any of this.

## 3. Your contact details
WhatsApp (+44 7731 454811), Telegram (+44 7731 454811) and your Discord invite are already set in `site/contact.js`. All demo and quote buttons open the new contact page (`contact.html`), where visitors pick what they need and send a ready-written message. If you prefer a Telegram username link, change `telegram` in that file to `https://t.me/yourusername`.

## 4. Google Search Console (the part that gets you into Google)
1. Open https://search.google.com/search-console and **Add property**. Best: **Domain** and `cbrtvplayer.com` (verify with a DNS TXT record at Namecheap; it covers www and https together). Or choose **URL prefix** with `https://cbrtvplayer.com/` and **HTML tag** verification.
2. (URL prefix only) Copy the `content="..."` code. Copy the `content="..."` code.
3. (URL prefix only) In `index.html`, `editor.html` and `contact.html` find the commented block "Search Console: remove the comment markers…", remove the `<!--` and `-->` lines, paste the code, upload the two files again, then click **Verify**.
4. **Sitemaps** → enter `sitemap.xml` → Submit.
5. **URL inspection** → paste your home page address → **Request indexing**. Do the same for `editor.html` and `contact.html`.
6. Optional: **Bing Webmaster Tools** (bing.com/webmasters) – you can import the site from Search Console in one click. Bing also feeds DuckDuckGo and others.
Indexing usually takes a few days to a few weeks.

## 5. What is already done in the site
- Optimised titles and descriptions for both pages, one H1 per page, clear headings, descriptive image alt text, `<main>` landmark.
- Canonical URLs, Open Graph and Twitter share cards with 1200×630 images, favicons, web manifest.
- Structured data (JSON-LD): Organization, WebSite, SoftwareApplication / WebApplication, FAQPage and breadcrumbs.
- 12 visible FAQ answers written around what people actually search ("IPTV player Xtream M3U", "how to add EPG to IPTV", "remove dead IPTV channels"…), also marked up as FAQ rich results.
- A contact page (`contact.html`) in the sitemap with a ContactPage schema; Organization schema with your contact details.
- `sitemap.xml`, `robots.txt`, `404.html`, internal links between player, panel and editor in the footer.
- Speed: control-panel screenshots converted to WebP (3.6 MB → about 1 MB).

## 6. Keywords the pages target
**Home page:** IPTV player, IPTV player Android TV, IPTV player Fire TV / Firestick, Xtream Codes player, M3U player, custom / white-label IPTV app, IPTV control panel, IPTV device management, IPTV player with EPG, IPTV player Windows / Mac / Linux.
**Editor page:** IPTV editor, M3U editor, M3U playlist editor, Xtream playlist editor, EPG editor, XMLTV editor, IPTV playlist manager / cleaner, remove dead IPTV channels, TMDB IPTV, IPTV logo editor, IPTV stream checker, IPTV AI assistant, PPV EPG.
I deliberately did not target "free IPTV", "IPTV subscription" or channel-name searches: those draw the wrong audience, Google treats them harshly, and the site does not sell content.

## 7. What moves you up (the tags alone are not enough)
- **Own domain:** done – cbrtvplayer.com. Keep it for the website only, separate from your Xtream domain.
- **Backlinks.** Link to the site from cbrtv.com/download, your YouTube videos, social profiles, forums and directories where your customers are.
- **Video.** A short YouTube demo of the player, panel and editor (title with the keywords above, link in the description) often ranks on its own.
- **More pages.** Short guides each get their own search traffic: "M3U vs Xtream Codes", "How to add an EPG to your IPTV playlist", "How to remove dead channels", "Best settings for an IPTV player on Fire Stick". Tell me and I will write them as pages.
- **Real screenshots and reviews** from customers, once you have them.
No one can promise a ranking; competition for "IPTV player" is high, so the editor and panel terms ("IPTV editor", "IPTV control panel", "EPG editor") are your best chance of reaching the top first.
