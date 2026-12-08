/**
 * Scene: Main Content (3-20s)
 * Purpose: Present the 3 skills with visuals
 */

let timelineMain = null;

export function initMain(parent = null, offset = 0) {
  const host = document.getElementById('scene-main');
  if (!host) return;

  host.innerHTML = `
    <template>
      <style>
        .scene-host #root { width: 100%; height: 100%; background: transparent; position: relative; }
        .main-bg { position: absolute; inset: 0; background: var(--bg-dark); }
        .skill-card { position: absolute; width: 520px; height: 720px; background: var(--bg-card); border: 1px solid rgba(148,163,184,0.1); border-radius: 20px; padding: 32px; display: flex; flex-direction: column; align-items: center; text-align: center; }
        .skill-number { font-size: 120px; font-weight: 800; color: var(--brand-primary); opacity: 0.15; line-height: 1; margin-bottom: -40px; }
        .skill-icon { width: 100px; height: 100px; border-radius: 24px; display: flex; align-items: center; justify-content: center; font-size: 48px; margin-bottom: 24px; }
        .skill-icon.ffmpeg { background: linear-gradient(135deg, #dc2626, #ef4444); }
        .skill-icon.design { background: linear-gradient(135deg, #8b5cf6, #a855f7); }
        .skill-icon.voice { background: linear-gradient(135deg, #0ea5e9, #38bdf8); }
        .skill-title { font-size: 36px; font-weight: 700; margin-bottom: 12px; }
        .skill-desc { font-size: 20px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 32px; }
        .skill-features { list-style: none; display: flex; flex-direction: column; gap: 12px; width: 100%; }
        .skill-features li { font-size: 18px; color: var(--text-primary); display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid rgba(148,163,184,0.1); }
        .skill-features li:last-child { border-bottom: none; }
        .skill-features .check { width: 24px; height: 24px; border-radius: 6px; background: var(--brand-primary); display: flex; align-items: center; justify-content: center; font-size: 14px; color: white; flex-shrink: 0; }
        .skill-tag { position: absolute; bottom: 24px; left: 50%; transform: translateX(-50%); font-size: 14px; color: var(--text-muted); }
        .skill-tag.free { color: var(--brand-accent); font-weight: 600; }
      </style>
      <div id="root">
        <div class="main-bg"></div>

        <!-- Skill 1: FFmpeg (left) -->
        <div class="skill-card clip" id="skill-ffmpeg" data-start="3" data-duration="17" data-track-index="0" style="left: 5%; top: 50%; transform: translateY(-50%);">
          <div class="skill-number">01</div>
          <div class="skill-icon ffmpeg">🎬</div>
          <h2 class="skill-title">FFmpeg Skill</h2>
          <p class="skill-desc">Editor video penuh di dalam Claude</p>
          <ul class="skill-features">
            <li><span class="check">✓</span> Potong & gabung video</li>
            <li><span class="check">✓</span> Tambah caption auto</li>
            <li><span class="check">✓</span> Reframe untuk Shorts</li>
            <li><span class="check">✓</span> Semak kerja sendiri</li>
          </ul>
          <span class="skill-tag free">PERCUMA & OPEN SOURCE</span>
        </div>

        <!-- Skill 2: Design to Motion (center) -->
        <div class="skill-card clip" id="skill-design" data-start="5" data-duration="15" data-track-index="1" style="left: 50%; top: 50%; transform: translate(-50%, -50%);">
          <div class="skill-number">02</div>
          <div class="skill-icon design">✨</div>
          <h2 class="skill-title">Design to Motion</h2>
          <p class="skill-desc">Reka bentuk datar → animated MP4</p>
          <ul class="skill-features">
            <li><span class="check">✓</span> Figma → motion</li>
            <li><span class="check">✓</span> HTML/CSS → video</li>
            <li><span class="check">✓</span> Kinetic typography</li>
            <li><span class="check">✓</span> Micro-interactions</li>
          </ul>
          <span class="skill-tag free">PERCUMA & OPEN SOURCE</span>
        </div>

        <!-- Skill 3: Voice Studio (right) -->
        <div class="skill-card clip" id="skill-voice" data-start="7" data-duration="13" data-track-index="2" style="right: 5%; top: 50%; transform: translateY(-50%);">
          <div class="skill-number">03</div>
          <div class="skill-icon voice">🎤</div>
          <h2 class="skill-title">Voice Studio</h2>
          <p class="skill-desc">Klon suara & dub video lokal</p>
          <ul class="skill-features">
            <li><span class="check">✓</span> 88k+ stars GitHub</li>
            <li><span class="check">✓</span> Voice cloning</li>
            <li><span class="check">✓</span> Dubbing multi-bahasa</li>
            <li><span class="check">✓</span> 100% offline</li>
          </ul>
          <span class="skill-tag free">PERCUMA & OPEN SOURCE</span>
        </div>
      </div>
    </template>
  `;

  const template = host.querySelector('template');
  const fragment = template.content;

  // Clone the fragment contents into the host
  const clone = document.importNode(fragment, true);
  host.appendChild(clone);

  // Now find the root element
  const root = host.querySelector('#root');
  if (!root) {
    console.error('Root element not found in template for main scene');
    return;
  }

  const tl = gsap.timeline({ paused: true });

  // Staggered entrance for each card
  const cards = [
    { id: '#skill-ffmpeg', delay: 0 },
    { id: '#skill-design', delay: 0.3 },
    { id: '#skill-voice', delay: 0.6 }
  ];

  cards.forEach(({ id, delay }) => {
    tl.from(id, {
      x: -200,
      opacity: 0,
      rotation: -5,
      duration: 0.8,
      ease: 'back.out(1.5)'
    }, delay)
    .from(`${id} .skill-number`, {
      scale: 0,
      rotation: 180,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)'
    }, delay + 0.2)
    .from(`${id} .skill-icon`, {
      scale: 0,
      rotation: -90,
      duration: 0.5,
      ease: 'back.out(2)'
    }, delay + 0.3)
    .from(`${id} .skill-title`, {
      y: 30,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.out'
    }, delay + 0.4)
    .from(`${id} .skill-desc`, {
      y: 20,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.out'
    }, delay + 0.5)
    .from(`${id} .skill-features li`, {
      x: -50,
      opacity: 0,
      duration: 0.3,
      stagger: 0.1,
      ease: 'power2.out'
    }, delay + 0.6)
    .from(`${id} .skill-tag`, {
      y: 20,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.out'
    }, delay + 1);
  });

  // Subtle floating animation during hold
  cards.forEach(({ id }) => {
    tl.to(id, {
      y: '-=10',
      duration: 2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: 3
    }, 4);
  });

  if (parent) {
    parent.add(tl, offset);
    // A paused child timeline does not follow a paused parent's playhead,
    // so leave the child running and let the root timeline drive it.
    tl.play();
  } else {
    window.__timelines = window.__timelines || {};
    window.__timelines['main'] = tl;
  }

  timelineMain = tl;

  return tl;
}

export { timelineMain };