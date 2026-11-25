# Konten Video dan Skill Pembinaan

## Kesimpulan

Ya, boleh mencipta video sejenis dengan skills & assets ada.

- **Skill utama:** `remotion-claude-skill` (template highlightArabic + terjemahan)
- **Database reference:** `shamela-bot` (686 kitab Arab — untuk dapat teks ayat)
- **Visual style:** `motion-design` + `lemo-opuscar` (100 gaya)
- **Audio:** `voicestudio` (rekod Arabic) atau extract dari video

## Struktur Projek

```
claude-video-studio/
├── index.html              # Root composition (1920x1080, 30s, 30fps)
├── SPEC.md                 # Full specification
├── CONTENT-VIDEO-SKILLS.md # Skill & asset referensi (fail ini)
├── compositions/
│   ├── hook.js             # Scene 0-3s: Hook/Intro
│   ├── main.js             # Scene 3-20s: 3 skill cards
│   ├── cta.js              # Scene 20-30s: Call to action
│   └── captions.js         # Full duration: Synced captions
├── assets/
│   ├── audio/              # narration.wav, music.mp3, sfx.mp3
│   ├── fonts/              # Bundled fonts (optional)
│   ├── images/             # Static images
│   └── video/              # Source footage
├── scripts/                # Utility scripts
├── references/             # Reference videos, style guides
└── output/                 # Rendered output
```

## Skills yang Digunakan

| Skill | Kegunaan |
|-------|----------|
| `remotion-claude-skill` | Template highlightArabic + terjemahan Melayu |
| `motion-design` | Timing, easing, Disney principles |
| `lemo-opuscar` | 100 film styles untuk visual |
| `claude-video-studio` | Gallery → 5 questions → auto-build |
| `voicestudio` | Local TTS, transcription, dubbing |
| `watch` | Analyze video (YouTube, lokal) |
| `instagram-skill` | Buat carousel/Reels Instagram |
| `youtube-skill` | Download transcript, metadata YouTube |
| `browser-harness` | Automatisasi browsing |

## Cara Kerja (10 minit)

1. **Setup projek:** `npx create-video@latest` (say YES to Remotion Agent Skills)
2. **Edit Composition.tsx:** Masukkan Arabic text + terjemahan Melayu
3. **Render video:** `npx remotion render src/index.ts output/video.mp4`
4. **Verify:** Lihat video, setiap kata Arab highlight, terjemahan di bawah

## Aset yang Sudah Ada

- `motions-design` skill — timing & easing
- `lemo-opuscar` — 100 film styles
- `claude-video-studio` — struktur composition 30s
- `shamela-bot` — database 686 kitab Arab (reference teks)
- `voice-studio` — rekod audio Arabic

## Trigger Utama

Selalu taip `/list skills` atau `dir "C:\Users\rosma\.claude\skills\"` bila mula sesi baru untuk mengingat apa yang ada (di bawah 2 minit).

Simpan di MEMORY.md: `- [konten-video](CONTENT-VIDEO-SKILLS.md) — hook`