# V6 original art and source inspection

## Generated transparent foreground artworks

Generated with OpenAI image_gen on 2026-11-28 specifically for Mission Greece, retained as local transparent PNG files. They are clearly artistic, symbolic illustrations, not historical people, museum objects, documentary photographs or evidence of crisis events.

- `marble-reflection.png`: fictional anonymous classical marble bust; original symbol of economic reflection and civic fragility. No identifiable historical person was requested. Original generation remains in the execution workspace `generated_images/exec-ed237aa1-0e67-41f7-a4c3-a2590e52f30e.png`.
- `fractured-institution.png`: original suspended broken marble column with coral lighting; metaphor for institutional fragility. Not a representation of archaeological remains. Original generation remains at `generated_images/exec-30a626fc-092e-4810-90ab-9239a5b8ee63.png`.

These images were generated as new cutouts using image_gen with transparency requested. They were copied byte-for-byte into this project; no image-editing scripts were used.

## Original SVGs

- `euro-ribbon.svg`: original folded financial-paper sculpture with euro glyph; visibly marked original symbolic art, NOT legal tender. Not an image/reproduction of an actual euro banknote.
- `civic-institution.svg`: stylised original Greek civic architecture illustration. Not a photograph of Parliament or any assertion about a specific real building.
- `mediterranean-recovery.svg`: original coastal settlement, sea, sun and olive-branch illustration. Not a documentary landscape.

Original V5 case-document and architectural study are reused only in a few specifically configured scenes; the Acropolis study appears as the primary subject only in A06. Every scene now has an explicit composition configuration.

All assets are local; runtime requires no image CDN. The implementation is layered 2D imagery with occlusion and separate motion targets. It is NOT genuine 3D rendering.

## Additional ThreeUI source inspected

Inspected actual local source in `/workspace/threeui`:
- `src/shaders/text-path-studies/TextPathStudies.tsx` — actual variants include `outline-typeflow`, `morphing-glyph-cloud`, `cloth-study`, `ripple-study`, `ball-study`. Uses raw full HTML source inside a controlled isolated renderer; focus CSS changes card/figure layout. Appropriate for an isolated motion specimen, but its autonomous continuous typographic deformation would weaken stable classroom headings and the dense academic diagrams. Not forced into core scenes.
- `src/shaders/section-elements/SectionElements.tsx` — actual `EditorialIntroSection` combines locally bundled SVG graphics, a device illustration and editorial copy; module imports section-elements.css. Inspected composition uses product/testimonial imagery, not Greek historical subjects; not appropriate to copy whole into this project.
- Repository `LICENSE`: MIT License, copyright 2026 Meng To. Existing exact UplinkLoader source files remain unmodified by the art redesign.

No uninspected/imaginary ThreeUI APIs are used for the new original scene art.

Runtime optimization: transparent WebP derivatives (quality88) of both PNGs are used by Art.tsx. Original PNG masters are retained. Compression changes no authorship or historical status; both remain symbolic original artwork, not documentary photographs.
PNG masters are preserved under references/art-masters/ rather than public/ so unused full-size masters are not sent to the deployed website. The active local assets are public/art/v6/*.webp.
