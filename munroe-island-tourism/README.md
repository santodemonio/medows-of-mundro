# Munroe Island Tourism — Digital Brochure Guide

An interactive, mobile-first digital tourism brochure built for tour operators on **Munroe Island (Kollam, Kerala)**.

---

## 1. How to Update Business Info, Prices & Photos

All business information is stored in one single configuration file so you never have to edit website code:

**File to edit:** `src/config/brochureConfig.ts`

Inside `brochureConfig.ts`, you can update:

1. **Business Name & Logo (`business`)**
   - `name`: Your tourism business name.
   - `logoUrl`: Path or URL to your logo image (leave `""` to use the built-in canoe emblem).
2. **Contact & Social Details (`contact`)**
   - `whatsappNumber`: Enter your WhatsApp number in international format with country code and no `+` or spaces (for example, `"919876543210"`).
   - `phoneDisplay` & `phoneHref`: Your display number and `tel:` link.
   - `email`, `address`, `googleMapsUrl`: Your inquiry email, boat jetty address, and Google Maps pin link.
   - `instagramUrl`, `instagramHandle`, `facebookUrl`, `facebookPageName`: Your social media links.
3. **Tour Packages & INR Prices (`packages`)**
   - Update `name`, `duration`, `departureWindow`, `priceInr` (e.g., `"₹1,200"`), `description`, `included`, and `image` for each package.
4. **Photo Gallery (`gallery`)**
   - Place new images inside `src/assets/images/` (or `public/images/`) and reference their path in `gallery` or `packages`.

---

## 2. How to Deploy & Get a Public Shareable Link

### Option A: Publish Directly from AI Studio
Use the **Publish** action in AI Studio to host the app and receive a live public URL immediately.

### Option B: Deploy for Free on Vercel or Netlify
1. Push this project folder to a GitHub repository.
2. Connect the repository to **Vercel** (`vercel.com`) or **Netlify** (`netlify.com`).
3. Use these build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Deploy to receive a public HTTPS link (e.g., `https://your-munroe-tours.vercel.app`).

### Option C: Print a QR Code for Tourists
1. Open your deployed website URL on your phone or computer.
2. Scroll to **Contact & Location** (or open the mobile menu) and click **QR & Share**.
3. Click **Download Printable QR (SVG)** to save a crisp vector QR code you can print on boat standees, hotel reception cards, and signboards.
