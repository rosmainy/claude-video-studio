/**
 * Scene: Captions (full duration)
 * Purpose: Synchronized captions for narration
 */

let timelineCaptions = null;

export function initCaptions(parent = null, offset = 0) {
  const host = document.getElementById('scene-captions');
  if (!host) return;

  // Caption data: { start, end, text }
  const captions = [
    { start: 0.5, end: 2.73, text: "Tiga skill video Claude" },
    { start: 3.13, end: 5.51, text: "Percuma dan sumber terbuka" },
    { start: 5.91, end: 9.05, text: "Satu: FFmpeg, editor video" },
    { start: 9.45, end: 12.57, text: "Potong, kapsyen, ubah saiz" },
    { start: 12.97, end: 16.02, text: "Dua: reka bentuk jadi animasi" },
    { start: 16.42, end: 19.8, text: "Tiga: Voice Studio, klon suara" },
    { start: 20.2, end: 22.77, text: "Tiga skill, sifar ringgit" },
    { start: 23.17, end: 25.48, text: "Mula bina video hari ini" },
    { start: 25.88, end: 28.4, text: "Pautan ada di ruangan penerangan" }
  ];

  host.innerHTML = `
    <template>
      <style>
        .scene-host #root { width: 100%; height: 100%; background: transparent; position: relative; pointer-events: none; }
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

  if (parent) {
    parent.add(tl, offset);
    // A paused child timeline does not follow a paused parent's playhead,
    // so leave the child running and let the root timeline drive it.
    tl.play();
  } else {
    window.__timelines = window.__timelines || {};
    window.__timelines['captions'] = tl;
  }

  timelineCaptions = tl;

  return tl;
}

export { timelineCaptions };