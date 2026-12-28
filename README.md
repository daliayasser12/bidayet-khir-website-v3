# Bdayet Khir (بداية الخير) — Website

A fast, bilingual (English / Arabic with full right-to-left support), accessible corporate website
for a landscaping company. React + Vite + React Router. **No backend.**

```
React + Vite (frontend only)
├── Formspree   → contact form → company email
├── WhatsApp    → floating button + links → direct chat
└── Google Maps → optional embed + directions button
```

## 1. Run it

Open the folder that contains `package.json` in VS Code, then in the terminal:

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).
For a production build: `npm run build` (output goes to `dist/`).

## 2. Deploy for free (Vercel or Netlify)

Import the project from GitHub. Build command `npm run build`, output folder `dist`.
`vercel.json` and `public/_redirects` are already included so that links such as
`/projects/water-park-landscape` work when opened directly.

After deploying, open `index.html` and change `og:image` to the full address, e.g.
`https://your-domain.com/og-image.jpg` (needed for nice WhatsApp/Facebook link previews).

## 3. How to connect the contact form (Formspree)

Until this is done, the form **does not send anything**. If someone submits it, they are told it
isn't connected and are offered a ready-made WhatsApp message instead (so no enquiry is lost).

1. Create a free account at https://formspree.io
2. Create a new form.
3. Enter the company email where enquiries should arrive: `bdayetkhir@gmail.com`
4. Copy the form endpoint — it looks like `https://formspree.io/f/xxxxxxxx`
5. Open `src/data/contact.js`
6. Find: `FORM_ENDPOINT: '[FORMSPREE_ENDPOINT]',`
7. Replace `[FORMSPREE_ENDPOINT]` with your real endpoint (keep the quotes)
8. Save, and run the site
9. Send a test message from the Contact page
10. Check the inbox (and Formspree's first-time confirmation email) to confirm it arrived

No passwords or secret keys are stored in the code — the endpoint is public by design.

## 4. Where to change things

| What | File |
|---|---|
| Phone, email, WhatsApp number, address, hours, map links, social links, Formspree endpoint | `src/data/contact.js` |
| All page text (English + Arabic) | `src/data/copy.js` |
| Services | `src/data/services.js` |
| Projects and design concepts | `src/data/projects.js` |
| Photos (file, size, alt text) | `src/data/images.js` + `src/assets/images/` |
| Colors, fonts, spacing | top of `src/index.css` |

**Hidden until filled in:** address, working hours, Google Maps and social links show nothing on the
site while they still contain `[...]` in `contact.js`. Fill them in and they appear automatically.

### Add a project
1. Put the photo in `src/assets/images/` (JPG/WebP, ideally under 1600px wide).
2. Register it in `src/data/images.js` (copy an existing line: import, then an entry with width, height and EN/AR alt text).
3. Copy a block in `src/data/projects.js`, give it a new `id`, and list the photos in `images`.
   - `type: 'built'` = photographed completed work.
   - `type: 'concept'` = a render/visualisation. These are labelled "Design concept" on the site.
   - Optional: add `location` and `year` — they only appear when you fill them in.

### Add the WhatsApp number / change the pre-filled message
`src/data/contact.js` → `whatsapp` (digits only, international format: Egypt = `20` + number without the leading 0) and `whatsappMessage`.

## 5. Accessibility

Skip-to-content link, keyboard-friendly menu / filters / image viewer, visible focus, labelled form
fields with spoken error messages, text alternatives for every image (in both languages),
`prefers-reduced-motion` respected, correct `lang`/`dir` switching. The site was checked with the
axe-core WCAG 2.1 AA audit on every page in both languages (0 violations).
