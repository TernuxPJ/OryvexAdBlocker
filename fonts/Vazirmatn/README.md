# Persian (Farsi) font — Vazirmatn

This extension is wired up to use **Vazirmatn** for Persian/RTL text (the
`fa` locale and any `dir="rtl"` content), the same way `fonts/Inter` is used
for English/Latin text.

This build environment has no internet access, so the actual Vazirmatn
`.woff2` files could not be downloaded and embedded here. The CSS
(`css/oryvex-brand.css`) already points at the filenames below — drop the
real files into this folder and Persian text will immediately render in
Vazirmatn, no code changes required:

- `fonts/Vazirmatn/Vazirmatn-Regular.woff2`
- `fonts/Vazirmatn/Vazirmatn-Medium.woff2`
- `fonts/Vazirmatn/Vazirmatn-SemiBold.woff2`

Get them from the official, OFL-1.1-licensed repository:
https://github.com/rastikerdar/vazirmatn (see its `fonts/webfonts/` folder
for the `.woff2` files, or use the "static" weights).

**Until then**, Persian text still renders cleanly: the font stack falls
back to the best Persian-capable font already on the user's system
(`Vazirmatn`, `IRANYekanX`, `Tahoma`, `Segoe UI`, `Arial`, then the
browser's generic `sans-serif`), so nothing looks broken — it just isn't
the exact Vazirmatn look until the files above are added.
