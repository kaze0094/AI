# ThreeUI — exact source verified and integrated

The complete three-file bundle supplied by the user was extracted without changing contents. All three SHA-256 hashes match the registered values; see tests/uplink-hashes.json. Files retain registered paths in src/shaders/.

Opening.tsx uses the exact configured imports and <UplinkLoader /> without extra props. Vite and TypeScript aliases resolve @designcodeio/threeui and its style.css to these verified local sources, not an unverified npm release. The authored sandboxed iframe, inline HTML/CSS/JS, motion and reset sequence are unchanged. Shared CSS font fragment-mono.woff2 is included with font license notes.

The source iframe requests Geist Mono through Google Fonts. Those original URLs remain unchanged to preserve exact source. Offline, the authored system monospace fallback renders; exact Google Font appearance is not guaranteed without Internet. Browser testing blocks external network and checks actual progress, 100%, cycle reset, and clean removal on proceeding to briefing.

The previous missing-CSS fallback is no longer used. No replacement footage or SYSTEM audio was generated. Silent briefing and the optional MP4 remain as before.
