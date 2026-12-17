# Creators.app — Login & Bookings Flow

A frontend-focused implementation of the **Creator Registration & Login** and **Bookings / Availability & pricing** flows from the Figma assignment, built with **React (Vite)** and plain CSS.

## Live demo

Run locally:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

Build for production:

```bash
npm run build
npm run preview
```

## Demo guide

The app is frontend-only and uses mocked state, so every state in the design can be explored without a backend.

### Login / registration flow

Start at `/login`:

1. **Sign In or Sign Up (3a)** — enter an email or switch to **Use Mobile Number** (`Send Code` → OTP).
   - Invalid email/phone shows the inline error state.
   - **Google / Apple** buttons sign in immediately and open the Bookings dashboard.
2. **Existing account (3b)** — use `aanya@example.com` (or any email containing `existing`).
   - Any password of 6+ characters logs in, e.g. `password123`.
   - Password `wrong` shows the “Incorrect password” error state.
3. **New account (3c)** — use any other email, e.g. `new.creator@example.com`.
   - Password must be 8+ characters with a letter, number and symbol (e.g. `StrongPass1!`).
4. **OTP verification (3e)** — any 6 digits verify (e.g. `123456`); `000000` shows the incorrect-code error. Resend countdown is live.
5. **Complete profile (3f)** — upload a JPG/PNG/WEBP photo (max 5 MB).
   - A valid upload opens the **Crop your photo** modal with zoom slider; **Save Photo** sets the avatar and shows **Replace Photo**.
   - Skipping the photo and pressing Continue shows the red avatar ring + “A profile photo is required” error state.
   - Files with `fail` in the filename simulate the **Upload failed** modal (Cancel / Try Again).
   - Usernames `admin`, `test`, `hello`, `creator`, `support` trigger the “username taken” error with suggestions.
6. **Your website (3g)** — live website preview; color and font options update the preview immediately. Both CTA buttons continue to the bookings flow.
7. **Forgot password** — reachable from 3b: **Reset your password** request screen and **Check your inbox** confirmation screen, matching the recovery frames.

New creators land on the **Bookings first-time intro (C0 alt)**. Existing creators / social sign-in land on the **Bookings dashboard**.

### Bookings flow

- **First-time intro (C0 alt)** — hero + 2-step get-started card. “Set up bookings” / “Set hours & prices” opens Availability.
- **Bookings dashboard** — stats, **Brands / Fans** request tabs, fan & brand requests, upcoming calls, next-call card, AI agent card and booking link.
  - Header actions: **Manage availability & Pricing** and **Schedule a brand call** (copies a brand-call link).
  - **View details** opens the request side panel (C23).
  - **Decline** opens the decline modal (C36); confirming removes the request, updates counts, adds the refundable toast with **Undo**, and switches the right rail to the post-decline metrics layout (C32).
  - **Accept** moves the request into Upcoming with confirmation toast + Undo.
  - **Next call card** cycles the call states: scheduled → join window (C48) → live/join now (C50). These states also drive the Home notifications (C51 / C51b).
  - **Upcoming row ⋯ menu** contains Reschedule, Cancel call and **Cancel all upcoming calls** (C49) with a confirmation modal + Undo toast.
- **Availability & pricing**
  - **Availability tab (C5):** toggle days, add inline hour ranges with custom time dropdowns (C25), copy hours to other days via popover (C26) including the “already have these hours / Same hours” variant (C26b).
  - **Pricing tab:** editable call prices for Video 30 min, Voice 15 min and Video 60 min.
  - **Add unavailable days modal (C27):** range selection calendar, note, affected booked-calls warning.
  - Booking rule selects, reset to recommended, barter card, floating booking-page pill (Copy / Open).
  - Editing marks the form dirty, enables **Save availability**, and shows Saving… → saved toast (C40 / C40b).
  - Leaving the page with unsaved changes opens the C41 modal (**Discard / Save and leave / Keep editing**).
  - Switching between Availability and Pricing with unsaved changes opens the C42 modal (**Discard / Save availability / Stay on Availability**).
- **Home** — the skeleton home page from C51/C51b. When the next call is in its join window or live, the matching notification appears top-right. A small “Preview call notification” pill on Home can also jump straight to those states.
- Other sidebar destinations are lightweight placeholders.

## Design match notes

- Figma reference: [Assignment — node 0-1](https://www.figma.com/design/YdyFaMZAga19l4V4gWkBpF/Assignment?node-id=0-1)
- Fonts: Inter for the app UI; Geist, Figtree, DM Sans and Urbanist are included for the website font picker.
- Avatars are bundled locally in `public/avatars` so no remote image calls are needed.
- Desktop-first layout matching the 1440px Figma frames, with responsive fallbacks for narrower screens.
- Some Figma frames show slightly different iterations of the dashboard (with/without stat cards, tabs, booking-link card). The app combines the richer elements so all interactions are present.

## Tech stack

- React 18 + React Router 6
- Vite 5
- Lucide icons
- Plain CSS with design tokens in `src/styles.css`

## Deploying

- **Vercel**: import the repository — framework preset **Vite**, build command `npm run build`, output directory `dist`. `vercel.json` already contains the SPA rewrite.
- **Render / Netlify**: static site with build command `npm run build` and publish directory `dist`; add an SPA rewrite of `/*` → `/index.html`.
# creators-app
