# LYCEUM | IX FABER LUDENS — LIA

Founder-facing visual command-center experience for Lebak Cawene World.

## CP-LIA-01 — Frontend foundation

Implemented on `feat/lia-cp01-foundation` as a static, mobile-first frontend.

### Included

- Responsive Founder command-center shell for desktop and Android.
- Custom 2D isometric SVG campus scene with seven selectable zones.
- Zone directory for desktop and a complete tap-friendly list on mobile.
- Zone detail panel with explicit preview / not-connected states.
- Subtle ambient motion, keyboard-accessible zone selection, and reduced-motion support.
- Founder Desk placeholders that do not invent priorities, agent activity, or approvals.
- Local system font stack; no runtime font CDN dependency.
- `.nojekyll` for static GitHub Pages compatibility.

### Current limitations

- Official logo binary is not yet verified in this repository. The header intentionally shows an asset-pending placeholder. The exact original artwork must be supplied before it can be integrated; no substitute logo is permitted.
- Zone routes, live project status, agent activity, task feeds, and approval data are not connected. Workspace entry stays disabled until those sources are verified.
- The campus artwork is the first custom vector composition, not the final high-detail architectural illustration.
- GitHub Pages deployment has not been enabled in this checkpoint.

## Principles

- Free-first / zero capital; static hosting first.
- LIA is a Founder command-center interface, not a game.
- Seven real workspace zones; Alun-alun Tengah is a shared plaza, not an eighth zone.
- Founder is the highest authority; AINUN is CEO / coordinator within approved scope.
- Display only verified project and operational data.
- Keep LIA separate from ISTUD and preserve RENAISSANCE / IX V2 repository boundaries.

## Files

- `index.html` — application structure and campus SVG.
- `styles.css` — visual system, responsive layout, and motion.
- `app.js` — zone navigation, detail panel, and local clock.
- `assets/brand/README.md` — official emblem asset requirements.

## Run / preview

Open `index.html` from a static web server or serve the repository root with any static file server. GitHub Pages can be configured later after the preview is reviewed and deployment is explicitly approved.

## Design references

- `LYCEUM-IX-V2/docs/16-LIA-LEBAK-CAWENE-VISUAL-REFERENCE-BOARD.md`
- `LYCEUM-IX-V2/docs/20-LIA-LEBAK-CAWENE-WORLD-LAYOUT-BUILDING-PLACEMENT.md`
- `LYCEUM-IX-V2/docs/21-LIA-LEBAK-CAWENE-VISUAL-COMPOSITION-SPECIFICATION.md`