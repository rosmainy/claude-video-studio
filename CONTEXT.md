# CONTEXT — claude-video-studio

Last updated: 2026-11-26

## Session goal

Determine whether this workspace could produce a short video, then install the
`artemnovitckii/claude-animation-skills` bundle so `/graph`, `/stick-figure` and the
other animation skills work on this Windows machine.

## Environment facts (verified this session)

| Item | State |
|---|---|
| Network | Working. `curl.exe` fails TLS (Schannel) but Node `fetch`, `git` and `npm` all reach the internet |
| Node / npm | v25.8.0 / 11.11.0 |
| ffmpeg / ffprobe | 8.1 (Gyan build, WinGet) |
| Python | 3.11.9 (WindowsApps) |
| Chrome / Edge | 158 / present |
| Git Bash | `C:\Program Files\Git\bin\bash.exe` |
| DSH sandbox | file policy now `danger-full-access`; approval prompts disabled |

## What was installed

1. **Repo clone**: `claude-animation-skills/` (this workspace) — 11 skills in `skills/`.
2. **Shared kit**: copied to `%USERPROFILE%\.claude\kit\`
   - `node_modules/` = three 0.169.0 + playwright 1.49.1 + @fontsource/montserrat
   - `vendor/gsap.min.js` (3.12.5, fetched via Node because curl TLS fails)
   - `fonts/` (Inter, Inter Tight, JetBrains Mono, Poppins, Lora, Pixelify)
   - `.venv/Scripts/python.exe` = numpy, scipy, soundfile, kokoro-onnx, sherpa-onnx
   - `models/` = kokoro-v1.0.onnx (310 MB), voices-v1.0.bin (27 MB),
     sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8 (encoder.int8.onnx 622 MB)
3. **Skills**: all 11 copied into `%USERPROFILE%\.claude\skills\` (they already existed;
   this refreshed them from the clone).
4. **Playwright Chromium** headless shell installed to
   `%LOCALAPPDATA%\ms-playwright\chromium_headless_shell-1148`.
5. **HyperFrames CLI** verified runnable: `npx hyperframes@0.8.34` (pinned by `kit/anim.py`).

## Windows patches applied (both the clone and `~/.claude` copies)

Repo upstream assumes macOS/Linux. Four edits were needed:

| File | Problem | Fix |
|---|---|---|
| `kit/anim.py` `hyperframes()` | `subprocess.run(['npx', ...])` → `FileNotFoundError`; Windows cannot CreateProcess `npx.cmd` | new `_npx()` helper resolves via `shutil.which` and runs `.cmd`/`.bat` through `cmd /c` |
| `kit/anim.py` `hyperframes()`, `duration()` | reader thread crashed with `UnicodeDecodeError` (cp1252 vs UTF-8 output), leaving `stdout=None` | subprocess calls now pass `encoding='utf-8', errors='replace'` |
| `skills/stick-figure/engine/make.sh` | `PY="$KIT/.venv/bin/python"` missing on Windows | falls back to `$KIT/.venv/Scripts/python.exe` |
| `skills/stick-figure/engine/make.sh` | ffmpeg concat list wrote POSIX `$PWD`, unopenable by Windows ffmpeg | uses `cygpath -m` for a `C:/...` path |
| `skills/{stick-figure,zach-d-films}/SKILL.md` | same venv path assumption in the "First use" snippet | documents the `Scripts/` fallback |

## Verified working

| Test | Result |
|---|---|
| `/graph` (2D, GSAP) | `.verify/graph-spec.mp4` — 4.0 s, 151 KB, rendered in 14 s |
| `/breakdown` (3D, three.js) | `.verify/breakdown-spec.mp4` — 4.2 s, 2.2 MB, rendered in 1 m 49 s |
| Kokoro TTS | 2-line script → 4.43 s voiceover + per-line wavs |
| Parakeet word alignment | 13 words timestamped from the TTS take |
| `/stick-figure` full reel | `.verify/pirate/pirate.mp4` — 37.3 s, 1080x1920, 30 fps, h264+aac, 68.4 MB; 121/121 words matched |

## Not yet verified

- `/zach-d-films` engine (WebGL, Playwright) — not run; shares Playwright + models with
  `/stick-figure`, so expect it to work.
- ElevenLabs path (`ELEVENLABS_API_KEY`) — untested, optional.
- The original `claude-video-studio` 30 s/16:9 project (`index.html` + `compositions/`)
  has **not** been rendered. Its `assets/audio/*` files are 0 bytes, so it is silent
  until narration/music are supplied.

## Verified working (final)

## How to use later

```powershell
# quick skill: write a spec json, then build (1080x1920, 30 fps)
python "$env:USERPROFILE\.claude\skills\graph\build.py" .\spec.json

# engine reel (needs Git Bash)
& 'C:\Program Files\Git\bin\bash.exe' -lc 'bash ~/.claude/skills/stick-figure/engine/make.sh ~/reels/pirate'
```

Output lands next to the spec file: `<name>.mp4` plus `<name>.sheet.jpg`
(contact sheet with the Instagram safe area marked in red).

## Second skill bundle: claude-watch → installed as `watch-editor`

The machine already had a **different** `watch` skill at `~/.claude/skills/watch`
(v0.3.2 — Gemini engine + local WhisperX + scene-change frames, no git repo).
`taoufik123-collab/claude-watch` is a separate lineage (v2: hook microscope,
pacing metrics, structured `report.md`, Obsidian ingest) and was therefore
installed **side by side** under the name `watch-editor` so `/watch` keeps working.

- Clone: `claude-watch/` (git, origin `taoufik123-collab/claude-watch`, main)
- Installed copy: `%USERPROFILE%\.claude\skills\watch-editor`
- Windows fixes: frontmatter `name: watch-editor`; every `python3` command in
  SKILL.md and in the user-facing hints of `setup.py` / `watch.py` / `whisper.py`
  now says `python` (the `python3` Store stub cannot run the script)
- Patch record: `patches/claude-watch-windows.patch`

Verified: `scripts/watch.py .verify/pirate/pirate.mp4 --intent "..." --no-whisper`
extracted 41 scene-aware frames and wrote `report.md` with its 10 pending-fill
markers. `setup.py --check` exits **3** only because no `GROQ_API_KEY` /
`OPENAI_API_KEY` is set in `~/.config/watch/.env`; captions still cover most
public videos, and `--no-whisper` keeps the run frames-only.

Tooling already present: `yt-dlp` 2026.08.19, `ffprobe` 8.1.

## Third bundle: Hypit (installed, render verified 2026-11-26)

Installed at the user's request ("clone viral videos" workflow). Note Snyk rated the
skill **High Risk** in the skills.sh assessment; the skill runs with full agent
permissions and drives an npm executable.

| Part | State |
|---|---|
| Skill | `~/.claude/skills/hypit` via `npx skills add hypit-ai/hypit -g --agent claude-code --yes` (71 files) |
| Executable | `@hypit/hypit@0.3.5` installed globally (`%APPDATA%\npm`) |
| Project | `hypit-demo/` with `package.json` → `"hypit": { "project": true }` |
| Runtime Profile | `hypit-demo/hypit.runtime.json` — endpoints `hypihub.default` (needs login/credits), `media.local`, `html.local`, `image.opencv.local` |
| Programs | `hypit programs prepare` ✅ (FFmpeg/FFprobe/OpenCV via uv) |
| Browsers | capture Chrome for Testing 153 (`~/.cache/puppeteer`) + html headless shell 152 (`~/.cache/hypit/html-rasterizer`) ✅ |
| `hypit doctor` | ✅ 0 diagnostics |
| **Video build** | ✅ **verified** — see below |

### Verified build (no paid model, fully local)

`hypit/` is a shallow clone of `hypit-ai/hypit` used as a fixture source:
`pnpm install` (26.6 s, pnpm 10.33.0) → `pnpm build:public-types` → `pnpm --filter
@example/chat-scene build`. Fixture additions to the clone: `package.json`
(`hypit.project: true`) and `.hypit/runtime` in `examples/semantic-composition`.

```powershell
node hypit/bin/hypit.mjs check chat.svml          # ✓ Source is valid, 11 outputs
node hypit/bin/hypit.mjs plan  chat.svrun         # 3 local requests, no Provider charge
node hypit/bin/hypit.mjs build chat.svrun --follow # 240 frames, ~20 s
node hypit/bin/hypit.mjs get <build> --output final.video --to <path>
```

Result `.verify/chat-example.mp4`: **540×960, 30 fps, h264 + aac, exactly 8.000000 s,
81,334 bytes**. Build id `bld_20261126T110156612Z_22DFE66519`.

### What local video authoring needs (solved)

The missing step is `@hypit/media-operations#Normalize`: `<media:Video>` only publishes raw
bytes, and `Normalize` inspects those bytes and republishes them as `SynchronizedMedia`
(`.media`), a local domain (`.domain`) and a length (`.extent`). Visual and Audio tracks
then place that normalized media. `hypit-demo/reel.svml` is the working minimal template:

```svml
<media:Video id="source" src="./assets/<clip>.mp4"/>
<mediaop:Normalize id="prepared" source={source} clock={clock}
  video="primary-moving" audio="default" span-authority="video"/>
<time:Timeline id="program" clock={clock} end="show.end">
  <time:Window id="show" from="start" for="10s"/>   <!-- or for={prepared.extent} -->
</time:Timeline>
<audio:Track id="sound" timeline={program.timeline}>
  <audio:Clip id="source-sound" source={prepared.media} during={program.show}/>
</audio:Track>
<visual:Track id="picture" timeline={program.timeline}>
  <visual:Clip id="source-picture" media={prepared.media} during={program.show}
    frame={full} z="10" fit="cover"/>
</visual:Track>
```

`frame` comes from `@hypit/timeline-author` — actually from `@hypit/spatial`'s `Frame`
element (`<space:Frame id="full" within={canvas.bounds} left="0%" …/>`); in that package
`Canvas` publishes `.canvas` and `.bounds`.

### Verified local-media build (2026-11-26)

```powershell
cd hypit-demo
hypit check reel.svml     # ✓ valid, 17 outputs
hypit plan  reel.svrun    # 5 local requests incl. inspect-media + normalize-media
hypit build reel.svrun --follow
hypit get <build> --output final.video --to <path>
```

Result `.verify/local-reel.mp4`: **1080×1920, 30 fps, h264 + aac 48 kHz stereo, exactly
10.000000 s, 3.91 MB**, rendered in **1 m 50 s** (300 frames, 2 rasterizer workers),
mean luma 135 (real picture, not a blank frame), and **SSIM 0.967 against the source
footage** — the pirate reel really does travel through Hypit's normalize → rasterize →
mux pipeline with no paid model. Build id `bld_20261126T114239450Z_FFF838BF9A`.

Windows gotcha: write `hypit.runtime.json` without a BOM — PowerShell 5.1's
`Set-Content -Encoding utf8` adds one and the CLI fails with `Unexpected token '\ufeff'`.

Legal note kept for future work: use Hypit to rebuild a viral video's *structure*
(new footage/captions), not to download-and-reupload someone else's video —
Content ID, DMCA and YouTube ToS all apply.




