# Deployment & Trigger Architecture (Phase 5)

## 1. Goal

Provide a clear Maintenance Log and Deployment strategy for the Techno Whisper static landing page, per the B.L.A.S.T protocol.

## 2. Trigger Rule

The project is exclusively a local Static generation at this time.
No webhooks or CI/CD pipelines have been configured.

## 3. Deployment Strategy (When Authorized)

Since the app is purely HTML/CSS/JS with no backend dependencies:

1. **GitHub Pages, Netlify, or Vercel** are the optimal hosts.
2. The `assets/` folder must be uploaded alongside `index.html`, `styles.css`, and `main.js`.
3. The WhatsApp redirect works natively in all modern browsers without server-side routing.

## 4. Maintenance / Self-Annealing Note

If the WhatsApp API formatting changes in the future, the only file that requires an update is `main.js` specifically inside the `generateWhatsAppLink` function.
