# Korganbek Nurassyl · Student Portfolio

A responsive editorial longread about Korganbek Nurassyl’s education, coursework, projects, interests, study plans, and contact details. It uses semantic HTML, custom CSS, and vanilla JavaScript, with Kazakh, Russian, and English translations.

## Project files

```text
.
├── index.html
├── assets/
│   └── images/
├── css/
│   └── styles.css
├── js/
│   ├── i18n.js
│   └── main.js
├── README.md
└── AGENTS.md
```

- `index.html` contains the semantic structure, contact and repository URLs, and readable English fallback content.
- `assets/images/` contains the personal portrait and the seven chapter images.
- `css/styles.css` defines the editorial layouts, themes, image frames, and hover effects.
- `js/i18n.js` contains the three matching locale dictionaries, including page metadata, photo captions, and alternative text.
- `js/main.js` handles language, theme, mobile navigation, and scroll-linked timelines. The language and theme choices are stored in the visitor’s browser.

The photographs stay within the reading flow. ScrollTrigger drives the timeline for each image, with smaller movements on narrow screens. The photographs and all chapter content remain visible with reduced motion or when the animation scripts are unavailable. Fixed-ratio frames reserve space while chapter images load and show a gradient if a file is unavailable.

The chapter navigation follows the reading position without changing the URL on scroll. Direct links to chapters account for the sticky header.

## Local preview

From the project root, run the following command with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). Use Ctrl+C to stop the server. You can also open `index.html` directly. Use the HTTP preview to test preference persistence because browser behavior for storage on local files varies.

## InfinityFree deployment

1. Open the domain’s `htdocs/` directory in the InfinityFree File Manager or an FTP client. Upload `index.html`, `css/`, `js/`, and `assets/` directly into that directory with their names and structure intact. Keep the Markdown files with your source. [InfinityFree document-root guide](https://forum.infinityfree.com/t/why-do-i-see-the-default-welcome-page/49317/1)
2. Confirm that your domain has a valid SSL certificate. InfinityFree’s free subdomains include HTTPS. For a custom domain, follow the certificate setup guide in the client area. [InfinityFree SSL guide](https://forum.infinityfree.com/t/how-to-get-free-ssl-https-on-infinityfree/49323)
3. Open your domain over HTTPS. Check each language, reload to check persistence, open the mobile menu, and follow the contact and repository links. The uploaded files serve directly with no install or build step.

## Privacy and asset licenses

The site uses no analytics, tracking scripts, cookies, or contact form. Language and theme preferences stay in browser local storage. The browser requests two animation scripts from jsDelivr without a referrer. The email link opens the visitor’s mail client, and project links open GitHub.

The site uses system fonts. GSAP and ScrollTrigger 3.15.1 load over HTTPS from jsDelivr under the [Standard “No Charge” GSAP License](https://gsap.com/standard-license/).

## Image Credits / Attribution

The six chapter images with placeholder credits were supplied without attribution metadata. Fill in their original source and applicable license before public deployment. If any image is replaced, update the row with the new creator and license.

| Local image | Creator / source | License |
| --- | --- | --- |
| `assets/images/profile.jpg` | Personal portrait supplied by Korganbek Nurassyl (from `me.jpeg`) | Supplied for use on this portfolio |
| `assets/images/kbtu.jpg` | [Add original photographer and source URL] | [Add license or usage permission] |
| `assets/images/laptop-code.jpg` | [Add original photographer and source URL] | [Add license or usage permission] |
| `assets/images/billiards.jpg` | [Add original photographer and source URL] | [Add license or usage permission] |
| `assets/images/volleyball.jpg` | [Add original photographer and source URL] | [Add license or usage permission] |
| `assets/images/drawing.jpg` | [Add original artist and source URL] | [Add license or usage permission] |
| `assets/images/gaming.jpg` | [Add original rights holder and source URL] | [Add license or usage permission] |
| `assets/images/notebook.jpg` | [PNW Production, Pexels](https://www.pexels.com/photo/a-white-graphing-paper-beside-a-brown-pencil-8250886/) | [Pexels License](https://www.pexels.com/license/) |
