# Beyond Lost

**Every item has a way home.** Beyond Lost is a clean, responsive community lost-and-found board.

## Features
- Create Lost or Found listings with name, category, location, date and description.
- Optional item photo upload (up to 2 MB).
- Browse all active listings; filter by Lost / Found and category.
- Search by item, place or description.
- Basic keyword-based possible-match suggestions.
- Private-style claim request form: no contact details are displayed on public cards.
- Mark an item as returned to remove it from the active board.
- Founder section for Anisha, Grade 9.
- Responsive layout for phones, tablets and desktops.

## Run locally
Open `index.html` in a browser. No build tools or package installation are required.

## Publish with GitHub Pages
1. Create a GitHub repository named `beyond-lost` (or your preferred repository name).
2. Upload `index.html`, `styles.css`, `app.js`, and this `README.md` to the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish the site. Your URL will look like `https://YOUR-USERNAME.github.io/beyond-lost/`.

## Important demo limitation
This version is a front-end GitHub Pages prototype. Listings and claim requests are stored in the current browser using `localStorage`; they are **not shared between different people, browsers, or devices**. The claim form stores a request locally but does not deliver it to the listing owner. This is intentional for a safe prototype and means it should not be presented as a live community service yet.

For a real multi-user launch, connect a backend such as Firebase:
- Firebase Authentication for user accounts.
- Cloud Firestore for listings, claims, status updates and message threads.
- Firebase Storage for item photos.
- Firestore security rules so only the listing owner and the claimant can read a private conversation.
- Do not put email addresses or phone numbers in public listing documents.
- Add moderation, report/block controls and safe handover guidance before opening it to the public.

## Founder
**Anisha — Founder, Grade 9**

“Technology is at its best when it brings people together. Beyond Lost was created to make helping someone feel simple, thoughtful, and accessible to everyone.”
