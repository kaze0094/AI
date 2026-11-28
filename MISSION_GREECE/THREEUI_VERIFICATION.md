# ThreeUI integration verification

Retrieved complete source from MengTo/threeui main via GitHub, 2026-11-28.
- src/vendor/UplinkLoader.tsx SHA-256: 763a8ed26e854ad8331bdc530d9fb1570c81d659ca9bc97e3f26f89b0d2ecb67 (matches V4.0).
- src/vendor/uplink-loader.html SHA-256: f73bb2963501b88b1642bd94aca10d20d778f0881f70b71a30c7267a73f9b969 (matches V4.0).
- Required src/shaders/threeui.css: GitHub 404; source-code endpoint unavailable through web tool. Required hash could not be verified.

V4.0 explicitly requires stopping exact integration when a required source cannot be retrieved. Accordingly the application displays a clearly labelled, minimal accessible activation fallback. The original verified component files are retained for future restoration, but are NOT imported/rendered. Do not claim the fallback is the authored ThreeUI animation.

Dependency inspection: component imports React useState/CSSProperties and a raw local HTML document, rendering an allow-scripts sandboxed iframe. Its HTML contains embedded CSS/JavaScript and Google Fonts links (Geist Mono). Those remote font links are another offline constraint to resolve if exact integration is restored. Current fallback makes no font/network requests.

SYSTEM: no audio generation tool or approved prerecorded audio was supplied. The application uses approved full text with manual line reveals and explicitly labels this as a silent accessible briefing. No false timing synchronisation, no automated narration after Slide 01.
