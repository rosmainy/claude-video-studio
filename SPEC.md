# SPEC: Top 3 Skills Video (Claude Video Studio)

## Video Overview
- **Title:** Top 3 Skills untuk Cipta Video dengan Claude
- **Duration:** 30 seconds
- **Aspect Ratio:** 16:9 (1920×1080)
- **Frame Rate:** 30 fps
- **Language:** Bahasa Malaysia (captions + narration)
- **Style:** Clean, modern, tech-focused motion graphics

## Scene Breakdown

| Scene | ID | Time | Duration | Purpose |
|-------|-----|------|----------|---------|
| Hook | `hook` | 0.0s | 3.0s | Grab attention, establish topic |
| Main | `main` | 3.0s | 17.0s | Present 3 skills with cards |
| CTA | `cta` | 20.0s | 10.0s | Call to action, branding |
| Captions | `captions` | 0.5s | 27.5s | Synchronized captions |

## Visual Specifications

### Colour Palette
```css
--brand-primary: #2563eb;    /* Blue 600 */
--brand-secondary: #0ea5e9;  /* Sky 500 */
--brand-accent: #f59e0b;     /* Amber 500 */
--bg-dark: #0f172a;          /* Slate 950 */
--bg-card: #1e293b;          /* Slate 800 */
--text-primary: #f8fafc;     /* Slate 50 */
--text-secondary: #94a3b8;   /* Slate 400 */
--text-muted: #64748b;       /* Slate 500 */
```

### Typography
- **Font:** Inter (Google Fonts)
- **Weights:** 400, 500, 600, 700, 800
- **Title size:** clamp(48px, 5vw, 96px)
- **Body size:** clamp(20px, 2.5vw, 32px)
- **Caption size:** 32px

### Safe Zones
- **Action Safe (90%):** 5% margin all sides
- **Title Safe (80%):** 10% margin all sides

## Animation Specifications (Motion Design Principles)

### Timing & Easing (per motion-design skill)
| Element Type | Duration | Easing |
|--------------|----------|--------|
| Entrance (primary) | 0.6-0.8s | power3.out / back.out(1.5) |
| Entrance (secondary) | 0.4-0.5s | power2.out / elastic.out(1, 0.5) |
| Stagger | 0.1-0.15s | - |
| Hold/Float | 2.0s | sine.inOut (yoyo) |
| Exit | 0.2-0.3s | power2.in |
| Button pulse | 0.8s | sine.inOut (yoyo ×3) |

### Three Pillars (Disney Principles Applied)
1. **Emotional Intent** → Excitement, trust, accessibility
2. **Visual Narrative** → Hook → Proof → Action
3. **Motion Craft** → Staggered reveal, anticipation, follow-through

### Choreography
- **1/3 Rule:** Max 1/3 screen elements moving simultaneously
- **Staggered entrance:** 0.3s delay per card
- **Primary layer:** Skill cards (main action)
- **Secondary layer:** Icons, numbers, underline
- **Ambient layer:** Particles, floating motion

## Audio Specifications

| Track | File | Purpose | Volume |
|-------|------|---------|--------|
| Narration | `assets/audio/narration.wav` | Voiceover (VoiceStudio) | 100% |
| Music | `assets/audio/music.mp3` | Background bed | 15-20% |
| SFX | `assets/audio/sfx.mp3` | Transitions, pops | 50% |

### Narration Script (Bahasa Malaysia)
```
[0.5-2.5s] Top 3 skills untuk cipta video dengan Claude
[3-5s] Semua percuma, open source, dan plug terus ke Claude Code
[5.5-8s] Nombor satu: FFmpeg Skill — editor video penuh dalam Claude
[8.5-11s] Dia potong, tambah caption, reframe untuk Shorts, semak kerja sendiri
[11.5-14s] Nombor dua: Design to Motion — tukar reka bentuk datar jadi animated MP4
[14.5-17s] Nombor tiga: Voice Studio — 88 ribu bintang GitHub, klon suara dan dub video
[17.5-20s] Editor, motion designer, voice actor — tiga skill, zero ringgit
[21-24s] Mulakan bina video hari ini — link di description
[24.5-28s] Dibina dengan HyperFrames, Claude Code, dan VoiceStudio
```

## Technical Requirements

### HyperFrames Contract Compliance
- [ ] All timed elements have `class="clip"`, `data-start`, `data-duration`
- [ ] Root has `data-duration="30"` (video length)
- [ ] Each composition registers `window.__timelines["id"] = tl`
- [ ] No `Date.now()`, `Math.random()`, network fetches in render path
- [ ] No CSS `transform` on GSAP-transformed elements
- [ ] Audio elements have `id` and `data-has-audio="true"`
- [ ] Asset paths relative: `assets/...`
- [ ] Fonts: Inter via Google Fonts (bundled fallback recommended)

### File Structure
```
claude-video-studio/
├── index.html              # Root composition
├── SPEC.md                 # This file
├── compositions/
│   ├── hook.js             # Scene 0-3s
│   ├── main.js             # Scene 3-20s
│   ├── cta.js              # Scene 20-30s
│   └── captions.js         # Full duration
├── assets/
│   ├── fonts/              # Bundled fonts (optional)
│   ├── images/             # Static images
│   ├── audio/
│   │   ├── narration.wav   # VoiceStudio output
│   │   ├── music.mp3       # Background music
│   │   └── sfx.mp3         # Sound effects
│   └── video/              # Source footage (if any)
├── scripts/                # Utility scripts
├── references/             # Reference videos, style guides
└── output/                 # Rendered output
```

## Production Checklist

### Pre-render
- [ ] `npx hyperframes check --json` → 0 errors
- [ ] All warnings reviewed
- [ ] `npx hyperframes snapshot --review` → preview in Studio
- [ ] Narration audio generated via VoiceStudio
- [ ] Music/SFX licensed and placed
- [ ] Captions timed to narration

### Render
- [ ] `npx hyperframes render` → `output/final.mp4`
- [ ] Verify output: 30s, 1920×1080, 30fps
- [ ] Check audio sync
- [ ] Verify captions readable

### Delivery
- [ ] Upload to YouTube Shorts / TikTok / Reels
- [ ] Add description with links
- [ ] Add tags: #ClaudeCode #VideoEditing #AI #HyperFrames #VoiceStudio

## References
- HyperFrames format: `references/format.md`
- Motion design: `references/motion.md`
- Sound design: `references/sound.md`
- VoiceStudio: `https://github.com/debpalash/VoiceStudio`
- claude-video: `https://github.com/bradautomates/claude-video`