# QuickQR – AdSense remediation release

This release keeps the existing QR generator and adds clearer publisher content and public information pages. It is a technical/content improvement, not a guarantee of AdSense approval.

## Changes in this release

- Disabled the AdSense script and removed the active ad unit from the QR generator. Keep ads disabled while reviewing the live site and fixing the policy notice.
- Removed the old ad-placeholder components and homepage placeholder placements.
- Replaced modal-only information screens with public URL routes: `/about`, `/contact`, `/privacy-policy`, and `/terms`.
- Added three educational guide routes: `/how-qr-codes-work`, `/create-a-qr-code`, and `/qr-code-best-practices`.
- Added explanatory content and links to the guides on the homepage.
- Updated the FAQ and technical explanations to avoid unsupported absolute claims.
- Corrected the privacy explanation to disclose that up to five recent QR items are stored in browser local storage. Depending on the QR type, saved items can contain the entered content and related metadata.
- Added a control on the Privacy Policy page to delete the recent QR data stored by this app in the current browser.
- Replaced the fake contact-form success state with a `mailto:` flow. It opens the visitor's configured email application; it does not send mail in the background.
- Added `robots.txt`, `sitemap.xml`, and a Vercel rewrite for the React app's public routes.

## Local setup

1. Install Node.js (use a current LTS release).
2. Extract this ZIP and open the project folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Set `VITE_CONTACT_EMAIL` to an inbox address you control. This value is public in the client bundle, so use it only as the intended public support address.
6. Run `npm run dev`.
7. Test the generator, all QR types, downloads, recent-code restore/delete, and every page listed below.
8. Run `npm run build` before deploying.

## Public routes to test

- `/`
- `/about`
- `/contact`
- `/privacy-policy`
- `/terms`
- `/how-qr-codes-work`
- `/create-a-qr-code`
- `/qr-code-best-practices`

## Deploying to Vercel

1. Commit and push the updated project to the GitHub repository connected to Vercel.
2. In Vercel, open **Project → Settings → Environment Variables**.
3. Add `VITE_CONTACT_EMAIL` with the public support inbox you want visitors to use. Apply it to the environments you deploy.
4. Redeploy the project.
5. Verify the pages above, plus `/robots.txt` and `/sitemap.xml`, on the live domain.
6. Submit the sitemap in Google Search Console and inspect important URLs for crawl/indexing issues.

## Before requesting another AdSense review

- Keep AdSense disabled while the remediation is being completed.
- Review Auto ads and manually placed ads in the AdSense account; removing code from this project does not automatically disable account-level Auto ads or code injected elsewhere.
- Verify no ads appear on loading, error, empty, generator-only, or other interaction-focused screens.
- Review all site pages for original, accurate, useful content and remove any claims that cannot be substantiated.
- Confirm the privacy policy accurately describes every active third-party service, cookie, analytics tool, and data-storage behavior. Update it if you enable advertising or analytics later.
- Confirm the Contact page opens the intended support email application and that the address is correct.
- Request review only after checking the live site and the Policy Centre notice.

## Known limitations

- The Contact page uses `mailto:`. Visitors need an email application configured; this is not a server-side contact form.
- This is a client-rendered React/Vite app. Google can render JavaScript, but route-specific pre-rendered HTML is not included in this release. Consider static pre-rendering if Search Console shows that important page content is not being discovered.
- The ZIP was updated, but a production build could not be verified in this environment because dependency installation (`npm ci`) timed out. Run `npm install` and `npm run build` locally before deploying.
- AdSense approval is decided by Google and cannot be guaranteed by code changes.
