# MISSION GREECE — V7

React presentation on the Greek debt crisis with 28 scenes, four missions, seven economic games and English–Vietnamese presenter scripts. Use live presentation or cinematic exploration with shared progress.

The opening runs The Press Scramble → Welcome Agent → Accept Mission → ThreeUI Uplink → Mission Control. H02 remains accessible in the index. The six original procedural GLB exhibits load locally as needed and fall back to the illustrated scene. See [model provenance](public/assets/models/manifest.json), [reference study](review/v7/REFERENCE_STUDY.md) and [Vietnamese presentation guide](HUONG_DAN_TIENG_VI.md).

The official MP4 is unavailable. Choose a local file at the video screen or select **Skip video** to continue. See [media instructions](public/media/README.txt) for the permanent file location.

## Run

- Edit with `npm ci` and `npm run dev`.
- Build and verify with `npm run build` and `npm test`.
- Run the V7 Playwright suite against `npm run preview -- --port 4173` with `npm run test:browser`. Set `QA_OUT_DIR` for the JSON report and screenshots. Set `QA_MP4` to a short fixture to test playback.
- Run `npm run test:motion` for GSAP transitions, fullscreen and all four WebGL worlds.
- Use `python3 serve.py` or `START_WINDOWS.bat` to serve the supplied offline build.

The final V7 source is on `mission-greece-final`. The V6 production history stays on `mission-greece-v6`. See [V6 storyboard](V6_STORYBOARD.md) for the original scene references and [academic notes](README_ACADEMIC.md) for the models and data.
