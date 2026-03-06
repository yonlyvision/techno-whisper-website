# Frontend Architecture & SOPs

## 1. Goal

Build a strictly static, backend-free, ultra-high-definition landing page for "Techno Whisper" with a centerpiece 3D animated logo.

## 2. Structure (The A.N.T. 3-Layer Architecture for Frontend)

- **HTML (index.html):** The pure structural layer.
- **CSS (styles.css):** The stylization. Must handle the responsive scaling, zero-gravity look, and dark-matter void aesthetics.
- **JS (main.js):** The "Tools" layer for the frontend. Handles the WhatsApp payload construction and interaction routing.

## 3. UI/UX Invariants

- **Hero Section:** Empty except for the "Cinematic, ultra-high-definition 3D logo reveal", the Main Headline, the Sub-headline, and the WhatsApp Quote Button.
- **Scroll Down Sections:**
  - Section A: Mobile & Tablet Rescue
  - Section B: Laptop & Desktop Revival

## 4. WhatsApp Click-to-Chat Logic (The "Link")

When the user clicks "Get a Quote", a modal/form will appear (or inline fields) asking for Make, Model, and Issue.
Upon submission, `main.js` will intercept, grab the values, URL-encode them, and set `window.location.href = "https://wa.me/<PHONE_NUMBER>?text=" + encodedString;`.

## 5. Edge Cases

- **Missing Data:** Form validation must ensure all fields are filled before allowing redirect.
- **Mobile responsiveness:** The page must look equally good on a smartphone. Logo animation must scale down without losing resolution aspect ratios.
