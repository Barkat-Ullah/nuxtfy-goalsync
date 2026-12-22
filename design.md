# GoalShare Web: Design Specification

This file is the single source of truth for all UI work. Follow it over your own defaults.
If a screenshot and this file disagree on visuals, the screenshot wins for content and this file wins for responsive layout.

## 0. Your role
You are a senior product designer and Nuxt engineer. You are adapting a mobile app design into a
production web product (desktop, laptop, tablet, mobile). Do NOT stretch mobile screens. Keep the
brand, content and flows, and re-compose the layout for each screen size.

Product: GoalShare (the Figma file is titled "GoalSync"; use "GoalShare" in the UI).
It helps salespeople and independent professionals manage goals, clients, time, budget and community.

## 1. Stack rules
- Nuxt 4, Vue 3 `<script setup lang="ts">`, Tailwind CSS v4, Nuxt UI v4.
- Use Nuxt UI components before writing custom ones. Check component props in the docs or the Nuxt UI
  MCP server. Never guess an API, and never use v2/v3 names or `@nuxt/ui-pro`.
- Icons: Lucide only, via `UIcon` (`i-lucide-*`). Google logo: `i-simple-icons-google`.
- Forms: `UForm` + `UFormField` + Zod. Charts: Unovis (`@unovis/vue`).
- Light mode only (`ui: { colorMode: false }`). No dark mode was designed.
- Theme through tokens in `app/assets/css/main.css` and `app/app.config.ts`. No hex values in components.

## 2. Design tokens
Colors below are estimated from screenshots. Replace them with exact Figma values when available.

| Token | Value | Use |
|---|---|---|
| brand-500 | #F64E0B | logo, active state, accents, large text |
| brand-600 | #D63F03 | primary button background with white text |
| brand-100 | #FFE0D4 | selected rows, soft fills |
| brand-50 | #FFF3EE | tinted card surface |
| accent | #F31D41 | floating add button, high priority, "pending" chart series |
| info | #1F5FD6 | medium priority, "completed"/secondary chart series |
| success | #22A34A | completed, approved |
| page | #FAF8F7 | app background |
| surface | #FFFFFF | cards |
| border | #EDE5E2 | card and input borders |
| text | #171412 | headings and body |
| muted | #6B625E | secondary text |

- Define a full `brand` scale (50-950) with `@theme static`, then set `ui.colors.primary: 'brand'`.
- The peach gradient (#FF9B86 to #FFDFD4) belongs ONLY to the landing hero, auth brand panel and the
  mobile app header. Desktop dashboards use the flat `page` background.

Typography (load with `@nuxt/fonts`; verify against Figma):
- UI and headings: "Space Grotesk". Motivational quotes only: "Playfair Display" italic.
- Scale: 12 / 14 (default body) / 16 / 20 / 24 / 32 px. Landing hero: `clamp(2.25rem, 5vw, 3.5rem)`.
- Weights 400, 500, 700. Numbers in stats, tables and timers use `tabular-nums`.

Shape and spacing:
- 4px grid. Card padding 16 (mobile) / 24 (desktop). Section gap 24 / 32.
- Radius: inputs and buttons 8px, cards 12px, modals 16px.
- Cards use a 1px border and at most `shadow-sm`. Control height 40px (44px minimum touch target on mobile).

## 3. What makes it look generated (forbidden)
- Purple/indigo gradients, glassmorphism, glow, blurred blobs, gradient text.
- A gradient or tinted background behind every page or card.
- Emojis as icons, mixed icon sets.
- A row of identical cards for every kind of content. Use lists and tables for records.
- Cards inside cards inside cards.
- Everything centered, or a narrow phone-width column in the middle of a desktop screen.
- Oversized headings, large empty padding, or `rounded-3xl` everywhere.
- Lorem ipsum, invented statistics, fake testimonials or fake client logos.
- Decorative animation. Use only 150-200ms transitions for hover, focus, open and close.

## 4. Responsive system (mobile first)
| Range | Navigation | Content |
|---|---|---|
| < 768px | bottom tab bar (Home, Mission, Analytics, Profile) + center add button | 1 column, 16px gutter |
| 768-1023px | slide-over sidebar opened from navbar | 2 columns |
| 1024-1279px | collapsible sidebar (icons only) | 12-column grid |
| >= 1280px | expanded sidebar, 256px | 12-column grid, max width 1440px |

- Desktop: the floating add button becomes a "New goal" button in the navbar.
- Forms: full-screen or bottom drawer on mobile (`UDrawer`), `UModal` or `USlideover` on desktop.
- Lists: stacked rows on mobile, `UTable` on desktop where data has columns.
- No horizontal page scroll at 360, 390, 768, 1024, 1280, 1440 or 1920px.

## 5. Routes, layouts, auth
Layouts: `public`, `auth`, `app` (user), `admin`.

Public and auth:
`/` landing, `/login`, `/register`, `/verify`, `/forgot-password`, `/reset-code`, `/reset-password`,
`/onboarding/profile`, `/onboarding/photo`, `/onboarding/subscription`, `/onboarding/pending`,
`/onboarding/approved`, `/admin` (admin entry and login), 

User (protected): `/dashboard`, `/mission`, `/goals/[id]`, `/budget`, `/customers/[id]`, `/analytics`,
`/priming`, `/vision-board`, `/community`, `/messages`, `/nudges`, `/profile`

Admin (protected): `/admin/users`, `/admin/users/[id]`, `/admin/reports`, `/admin/subscriptions`,
`/admin/approvals`, `/admin/approvals/[id]`

Route middleware (must work with SSR, no flash of the wrong page):
- Valid token + role USER: `/`, `/login`, `/register` redirect to `/dashboard`.
- Valid token + role ADMIN: `/admin` redirects to `/admin/users`.
- No token or expired token: protected pages redirect to the matching login.
- Wrong role: redirect to that role's own dashboard.
- Signed in but not yet approved: only onboarding pages are reachable.
- Prefer an httpOnly cookie set by the backend. Do not keep the token in localStorage.

## 6. Screens

### Public
- **Landing `/`**: built from the splash and two intro slides. Header (logo, Log in, Get started);
  hero with "Turn Your Schedule into Sales" and the running-figure illustration in a 2-column layout;
  second section "Stay on Top of Your Earnings" with the team illustration, mirrored; short feature
  list from real features (goals, client timer, budget, vision board, community); 3-month free trial
  note; footer. Reuse the Figma illustrations (export as SVG/WebP). Do not draw substitutes.
- **Admin entry `/admin`**: quiet split screen, logo and admin login only. No marketing, no register.

### Auth and onboarding
- Desktop: split layout, left brand panel (gradient, logo, illustration), right form max-width 440px.
  Mobile: form only with a small logo.
- Register: full name, email, password, confirm, terms consent, Google sign-in.
- Verify and reset code: 5 digits with `UPinInput`, resend action.
- Profile setup: business type, profession, city, address, phone. Two columns on desktop. Skippable.
- Photo upload: `UFileUpload`, JPG/PNG/JPEG, show the size limit, skippable.
- Subscription: 3-month free trial, monthly, yearly as selectable cards. Prices come from the API.
- Show a `UStepper` across profile, photo and plan. Pending and approved are centered status pages.

### User app
- **Dashboard**: desktop 8/4 grid. Left: quote banner with "Set now", today's progress stats (sales %,
  client sessions, time), today's goals. Right: quick links (Vision Board, Start Priming, Bible) and
  recent activity. Navbar: greeting with avatar, community and messages buttons.
- **Mission**: period select (Daily etc.) and calendar; 3 stat tiles; "View your budget"; goal list
  with priority badge, due date, time worked, break time, progress bar, delete (with confirm).
- **New goal** (modal/drawer): title, client target, description, category (Daily, Weekly, Monthly,
  Yearly) as segmented control, priority (High, Medium, Low), due date. Success shown as a toast on
  desktop and the success dialog on mobile.
- **Goal details**: desktop 2 columns. Main: goal header, counters (clients reached, talked with,
  sales completed), "time spent with client" grid, sales status list. Sticky side panel: client timer
  and break timer (start, pause, reset, save), then My Why and Affirmations. "End your day" is a clear
  final action with confirmation. Timers must survive a page reload.
- **Customers**: create in a modal (name, phone, notes); details page with edit.
- **Budget**: month select; budget, income, expenses summary with usage bar; add income and add
  expense; expense table on desktop, list on mobile.
- **Analytics**: stat row; goal completion trend (line, completed vs pending); progress distribution
  (radial); target vs completed by week (bar); total completed; average time; recent activity.
  Include a monthly filter. Every chart has a legend and tooltip.
- **Priming**: 16:9 media player, "Completed watching" button.
- **Vision board**: year filter, image grid (2 / 3 / 4 columns), upload modal.
- **Community**: profile list with Follow; 2-3 columns on desktop. Create community in 2 steps
  (name, description, members; then picture, skippable).
- **Messages**: desktop 2 panes (list with Personal/Community tabs, then conversation); mobile
  navigates list to chat. Menu: Block and Mute (personal), Leave and Mute (community).
- **Nudges**: quote cards in a responsive grid with "Set now" and download.
- **Profile**: NOT DESIGNED. Propose a simple settings page (profile fields, photo, password,
  subscription, log out) and ask for approval before building it.

### Admin
Shared shell: white sidebar (User Management, Reports & Analytics, Subscription, Approvals, Log out),
orange active item, top bar with avatar. Denser than the user app: 14px text, 48px table rows.
- **Users**: tabs All / Active / Suspended, search, pagination, table (user, email, joined, status,
  actions: activate/suspend, view, delete with confirm).
- **User profile**: editable form, save and cancel.
- **Reports**: "Analytics" tab (total, suspended, active users; income chart with period filter;
  pending approvals) and "Reports" tab (date, type, name, amount; date filter; PDF and Excel export).
- **Subscriptions**: plan tabs; edit name, title, price, duration.
- **Approvals**: list with Approve and View details; detail page with all submitted fields.

## 7. Every data screen must have
Loading (`USkeleton` matching the layout), empty (icon, one sentence, one action), error (message and
retry), and success feedback. Buttons show loading and block double submit.

## 8. Accessibility
Text contrast 4.5:1 or better, visible focus ring, full keyboard use, labels on all inputs,
`aria-label` on icon-only buttons, never use color alone to show priority or status.

## 9. Code structure
`app/layouts`, `app/pages`, `app/components/{ui,dashboard,goals,budget,chat,admin}`,
`app/composables`, `app/middleware`, `shared/types`.
Build shared pieces once: StatCard, GoalCard, ActivityList, PageHeader, EmptyState, TimerPanel.
Keep components under about 200 lines. Put mock data in typed files so an API can replace it.

## 10. How to work
1. Build in this order: tokens and theme, layouts and navigation, shared components, then one screen
   at a time.
2. Before coding a screen, state its layout for mobile, tablet and desktop in a few lines.
3. After coding, open it in the browser at 390, 768, 1280 and 1920px, screenshot, compare with the
   reference and this file, and fix what differs.
4. If text in a screenshot is unreadable or a behavior is unclear, ask. Do not invent it.
5. Stop after each screen for review.