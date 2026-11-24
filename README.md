# Claude Video Studio Project

Project structure for creating motion graphics videos with **HyperFrames**, **Claude Code**, and **VoiceStudio**.

## Quick Start

```bash
# 1. Install HyperFrames CLI (one-time)
npm i -g hyperframes

# 2. Init project (or use this folder)
cd claude-video-studio

# 3. Generate narration via VoiceStudio
#    Start VoiceStudio backend first: cd /path/to/VoiceStudio && bun run dev
#    Then generate narration:
curl -X POST http://localhost:3900/v1/audio/speech \
  -H "Content-Type: application/json" \
  -d '{"model":"tts-1","voice":"alloy","input":"YOUR_SCRIPT_HERE","response_format":"wav"}' \
  --output assets/audio/narration.wav

# 4. Add background music & SFX to assets/audio/

# 5. Preview in HyperFrames Studio
npx hyperframes snapshot --review

# 6. Check for errors
npx hyperframes check --json

# 7. Render final video
npx hyperframes render
# Output: output/final.mp4
```

## Project Structure

```
claude-video-studio/
├── index.html          # Root composition (1920x1080, 30s, 30fps)
├── SPEC.md             # Full specification (colours, timing, audio, etc.)
├── compositions/
│   ├── hook.js         # Scene 0-3s: Hook/Intro
│   ├── main.js         # Scene 3-20s: 3 skill cards
│   ├── cta.js          # Scene 20-30s: Call to action
│   └── captions.js     # Full duration: synced captions
├── assets/
│   ├── fonts/          # Bundled fonts (optional)
│   ├── images/         # Static images
│   ├── audio/
│   │   ├── narration.wav   # VoiceStudio generated
│   │   ├── music.mp3       # Background music
│   │   └── sfx.mp3         # Sound effects
│   └── video/          # Source footage
├── scripts/            # Utility scripts
├── references/         # Reference videos, style guides
└── output/             # Rendered output
```

## Skills Used

| Skill | Purpose |
|-------|---------|
| `hyperframes` | Core: HTML → video rendering |
| `hyperframes-cli` | Scaffold, check, preview, render |
| `hyperframes-registry` | 450+ ready components |
| `claude-video-studio` | Gallery → 5 questions → auto-build |
| `voicestudio` | Local TTS, transcription, dubbing |
| `motion-design` | Timing, easing, Disney principles |
| `dubbing` | Multi-language via ElevenLabs |
| `watch` | Analyze reference videos |
| `remotion-to-hyperframes` | Port from Remotion/After Effects |
| `reverse-any-video` | Rebuild video as editable project |

## Commands

```bash
# Development
npx hyperframes timeline --json      # Show timeline
npx hyperframes history --since mine # Show recent changes
npx hyperframes catch-up             # Sync with Studio edits

# Quality
npx hyperframes check --json         # Lint (fix all errors)
npx hyperframes snapshot --review    # Preview in Studio

# Render
npx hyperframes render               # Final MP4 to output/
npx hyperframes render --composition hook  # Render single scene
```

## VoiceStudio Integration

Start VoiceStudio backend:
```bash
cd /path/to/VoiceStudio
bun install
bun run setup:api
bun run dev
# Backend at http://localhost:3900
```

Generate narration:
```bash
curl -X POST http://localhost:3900/v1/audio/speech \
  -H "Content-Type: application/json" \
  -d @speech-request.json \
  --output assets/audio/narration.wav
```

`speech-request.json`:
```json
{
  "model": "tts-1",
  "voice": "alloy",
  "input": "Top 3 skills untuk cipta video dengan Claude...",
  "response_format": "wav"
}
```

## Customization

### Colours (edit in `index.html` and `SPEC.md`)
```css
--brand-primary: #2563eb;   /* Main brand blue */
--brand-secondary: #0ea5e9; /* Accent sky */
--brand-accent: #f59e0b;    /* Highlight amber */
```

### Duration
Change `data-duration` on `#root` in `index.html` and update scene timings in `SPEC.md` and composition files.

### Aspect Ratio
- 16:9 (1920×1080) — default, YouTube
- 9:16 (1080×1920) — Shorts/Reels/TikTok: change width/height in `index.html` and card layouts

## References

- [HyperFrames Docs](https://github.com/heygen-com/hyperframes)
- [VoiceStudio](https://github.com/debpalash/VoiceStudio)
- [claude-video](https://github.com/bradautomates/claude-video)
- [Claude Code](https://claude.com/claude-code)
## Lemo-Opuscar Integration

**100 film styles** available via `/lemo-opuscar` skill.

### Usage
```bash
# Setup (one-time)
cd /c/Users/rosma/lemo-opuscar
npm install

# Use skill
/lemo-opuscar "Buat video gaya watercolor tentang AI"
/lemo-opuscar "List all styles"
/lemo-opuscar "Style cel-anime-80s untuk explainer 30s"
```

### Styles Catalog
See `/c/Users/rosma/lemo-opuscar/styles/` or run `/lemo-opuscar` for interactive style selection.

### Integration with HyperFrames
1. Generate base composition with lemo-opuscar
2. Import to claude-video-studio compositions/
3. Add narration (VoiceStudio), captions, branding
4. Render via HyperFrames

### Style Examples for Shorts/Reels
| Style | Best For |
|-------|----------|
| `cel-anime-80s` | Nostalgic tech explainers |
| `watercolor` | Soft educational content |
| `whiteboard` | Tutorial/whiteboard explainer |
| `stick-explainer` | Simple concept explanation |
| `dataviz` | Data-driven content |
| `lowpoly-island` | 3D environment showcase |
| `kino-montage` | Cinematic storytelling |
| `silent-film` | Vintage/retro appeal |
