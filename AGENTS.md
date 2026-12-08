# Arahan untuk ejen AI (Hermes, Claude, atau lain-lain)

Baca fail ini dahulu. Fail dalam repo ialah sumber kebenaran, bukan memori sembang.

## Matlamat
Video animasi 30 saat dalam Bahasa Malaysia. **Semua pemprosesan video dibuat di Kaggle.**

## Peranan
| Siapa | Tugas |
|---|---|
| Pemilik | Beri arahan, tonton dan luluskan video |
| Ejen AI | Ubah skrip/kod, commit, push, hantar ke Kaggle, laporkan hasil |
| Kaggle | Jana suara, render MP4, ambil bingkai semakan |

## Aliran kerja
```
Arahan pemilik
  -> ejen ubah skrip/kod
  -> commit + push ke GitHub
  -> kaggle kernels push -p .
  -> Kaggle jalankan kaggle_render.ipynb
  -> berjaya? ya    -> kaggle kernels output ... -> pemilik tonton
              tidak -> baca log, baiki (maksimum 2 kali), kemudian lapor dan berhenti
```

## Peraturan
- JANGAN jalankan TTS, snapshot atau render di laptop.
- Semua aset yang Kaggle perlukan mesti ada di GitHub. Notebook hanya `git clone` repo ini.
- Repo ini awam: jangan commit token, kunci API, `.env` atau data peribadi.
- Jangan commit `voicestudio-backend/`, `lemo-opuscar/`, `.watch-skill/`, `.hyperframes/`, `output/`.
- Arahan yang berjalan lebih 5 minit di laptop: hentikan dan lapor.
- Jangan dakwa sesuatu berjaya tanpa semak outputnya.

## Fail penting
| Fail | Fungsi |
|---|---|
| `compositions/captions.js` | Teks narasi dan masa. Sumber tunggal untuk suara dan kapsyen |
| `compositions/hook.js`, `main.js`, `cta.js` | Babak |
| `index.html` | Timeline induk `window.__timelines.root` |
| `SPEC.md` | Spesifikasi video. Kemas kini bersama captions.js |
| `kaggle_render.ipynb` | Pasang alat, jana narasi, render, ambil bingkai |
| `kernel-metadata.json` | Tetapan kernel Kaggle |

`scenes/` dan `hypit-demo/` bukan sebahagian video utama.

Narasi: 9 ayat. Setiap ayat mesti muat dalam slotnya (dipercepat maksimum 1.25x), jika tidak notebook berhenti.

## Arahan Kaggle
Token disimpan oleh pemilik dalam `~/.kaggle/`. Jangan paparkan atau salin.
```
kaggle kernels push -p .
kaggle kernels status sumankolamjaga/claude-video-render   # setiap 2 minit, maksimum 30 minit
kaggle kernels output sumankolamjaga/claude-video-render -p output/
```
Hasil: `output/final.mp4` dan `output/frames/`.

## Status (kemas kini di hujung setiap sesi)
- 8 Dis 2026: kod dibaiki dan notebook di-push (`935ee03`). Render di Kaggle **belum disahkan**.
