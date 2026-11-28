# MISSION GREECE

One React + TypeScript interactive presentation: exactly 28 screens, seven games at eight locations, bilingual Presenter Mode, optional MP4 opening, and persistent classroom state.

Start with **HUONG_DAN_TIENG_VI.md** for offline launch, editing, video replacement and limitations. Source reference precedence is recorded in README_ACADEMIC.md; exact ThreeUI verification is recorded in THREEUI_VERIFICATION.md.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

To run the supplied production build with no npm/network: `python3 serve.py` (Python 3 required).

This repository and ZIP preserve the full project beyond any temporary browser tab. dist/ is the ready-to-serve production version; src/ is editable source; references/ contains the supplied materials. Do not call a silent fallback verified narration or a fully verified ThreeUI animation.


## Cập nhật UplinkLoader nguyên gốc
Cả ba source SHA-256 đã khớp; component gốc được tích hợp, thay opening dự phòng trước đây. Xem THREEUI_VERIFICATION.md và tests/uplink-report.json. Google Fonts trong iframe gốc cần Internet để giữ đúng Geist Mono; hiệu ứng vẫn chạy offline bằng font dự phòng của mã gốc. Audio SYSTEM vẫn chưa có. Những ghi chú cũ về thiếu CSS ThreeUI đã được thay thế bởi cập nhật này.
