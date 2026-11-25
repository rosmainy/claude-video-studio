/**
 * Scene: Captions (full duration)
 * Purpose: Synchronized captions for narration
 */

let timelineCaptions = null;

export function initCaptions() {
  const host = document.getElementById('scene-captions');
  if (!host) return;

  // Caption data: { start, end, text }
  const captions = [
    { start: 0.5, end: 2.5, text: "Top 3 skills untuk cipta video dengan Claude" },
    { start: 3, end: 5, text: "Semua percuma, open source, dan plug terus ke Claude Code" },
    { start: 5.5, end: 8, text: "Nombor satu: FFmpeg Skill — editor video penuh dalam Claude" },
    { start: 8.5, end: 11, text: "Dia potong, tambah caption, reframe untuk Shorts, semak kerja sendiri" },
    { start: 11.5, end: 14, text: "Nombor dua: Design to Motion — tukar reka bentuk datar jadi animated MP4" },
    { start: 14.5, end: 17, text: "Nombor tiga: Voice Studio — 88 ribu bintang GitHub, klon suara dan dub video" },
    { start: 17.5, end: 20, text: "Editor, motion designer, voice actor — tiga skill, zero ringgit" },
    { start: 21, end: 24, text: "Mulakan bina video hari ini — link di description" },
    { start: 24.5, end: 28, text: "Dibina dengan HyperFrames, Claude Code, dan VoiceStudio" }
  ];

  host.innerHTML = `
    <template>
      <style>
        #root { width: 100%; height: 100%; position: relative; pointer-events: none; }
        .caption-line {
          position: absolute;
          left: 50%;
          bottom: 12%;
          transform: translateX(-50%);
          font-size: 32px;
          font-weight: 600;
          color: var(--text-primary);
          text-align: center;
          max-width: 85%;
          line-height: 1.4;
          text-shadow: 0 4px 24px rgba(0,0,0,0.8), 0 0 0 1px rgba(0,0,0,0.5);
          background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.4) 100%);
          padding: 12px 24px;
          border-radius: 12px;
          opacity: 0;
          pointer-events: none;
        }
        .caption-line .highlight { color: var(--brand-accent); }
      </style>
      <div id="root">
        ${captions.map((c, i) => `
          <div class="caption-line clip" id="caption-${i}" data-start="${c.start}" data-duration="${c.end - c.start}" data-track-index="${i}">
            ${c.text}
          </div>
        `).join('')}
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
    console.error('Root element not found in template for captions scene');
    return;
  }

  const tl = gsap.timeline({ paused: true });

  captions.forEach((c, i) => {
    tl.from(`#caption-${i}`, {
      y: 40,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.out'
    }, c.start)
    .to(`#caption-${i}`, {
      y: -20,
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in'
    }, c.end - 0.2);
  });

  window.__timelines = window.__timelines || {};
  window.__timelines['captions'] = tl;

  timelineCaptions = tl;

  return tl;
}

export { timelineCaptions };