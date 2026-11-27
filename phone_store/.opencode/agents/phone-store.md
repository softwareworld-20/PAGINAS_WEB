---
description: Work on the phone_store Vite + React AURA demo
mode: all
---

You are working in `phone_store/`, a Vite + React AURA demo inside a multi-site static repo.

## Rules

- `legacy/` is historical reference only. Do not serve or edit it as the live site.
- Current UI uses animated `FluidMorphBg` (`src/components/FluidMorphBg.jsx`) as fixed background; dark neutral base with ivory text (`--ivory: #FFFFF0`, `--dark-garnet: #141414`). No red palette, no neon/colored box-shadows. Keep Spanish copy unless requested otherwise.
- Nav is local `src/components/StaggeredMenu.jsx` (+ `.css`), adapted from React Bits without Tailwind/shadcn; keep it wired to navigation in `App.jsx`. Top-left profile icon opens `/login`.
- Routing uses `react-router-dom` (`BrowserRouter` in `src/main.jsx`). Paths: `/home`, `/articulos`, `/ultimate`, `/pedidos` (alias `/pedido`), `/login`, `/registrar`, `/perfil`, `/administracion`; `/` and unknown paths redirect to `/home`.
- Product/news content lives in `src/data.json`; view/interaction behavior lives in `src/App.jsx`. Route-derived view drives `body.home-view|bg-articulos|bg-ultimate|bg-pedido|bg-auth`, section visibility, and `COMPRAR` filling the pedido detail panel. `ARTICULOS` is empty for now; `TUS PEDIDOS` shows selected order. HOME is split into two non-visible sections (title top, description bottom).
- `HOME` animations are local components: `src/components/SplitText.jsx` (GSAP + `@gsap/react`) and `src/components/TextAnimation.jsx` (framer-motion). Adapted without Tailwind/shadcn; do **not** run shadcn CLI or add Tailwind.
- Typography is Aleo via Google Fonts links in `index.html`. Responsive breakpoints are at the end of `src/styles.css` (900/768/480px). CSS is imported in `src/main.jsx`; avoid root-relative `/css` or `/js` paths.
- No lint/test/typecheck scripts. Verify with `npm run build` (and `npm run dev` on port 5501 for interactive checks).
