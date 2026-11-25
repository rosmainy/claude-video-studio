/**
 * Scene: Hook/Intro (0-3s)
 * Purpose: Grab attention, establish topic
 */

let timelineHook = null;

export function initHook() {
  const host = document.getElementById('scene-hook');
  if (!host) return;

  host.innerHTML = `
    <template>
      <style>
        #root { width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .hook-bg { position: absolute; inset: 0; background: linear-gradient(135deg, var(--bg-dark) 0%, #1e1b4b 100%); }
        .hook-title { font-size: clamp(48px, 5vw, 96px); font-weight: 800; line-height: 1.1; text-align: center; max-width: 90%; z-index: 10; }
        .hook-title .accent { color: var(--brand-accent); }
        .hook-subtitle { font-size: clamp(20px, 2.5vw, 32px); color: var(--text-secondary); margin-top: 16px; max-width: 80%; text-align: center; z-index: 10; }
        .hook-underline { width: 120px; height: 4px; background: linear-gradient(90deg, var(--brand-primary), var(--brand-accent)); border-radius: 2px; margin-top: 24px; z-index: 10; transform-origin: left; }
        .particles { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
        .particle { position: absolute; width: 4px; height: 4px; background: var(--brand-accent); border-radius: 50%; opacity: 0; }
      </style>
      <div id="root">
        <div class="hook-bg"></div>
        <div class="particles" id="particles"></div>
        <h1 class="hook-title clip" id="hook-title" data-start="0" data-duration="3" data-track-index="0">
          <span class="line1">Top 3 Skills</span><br>
          <span class="line2 accent">Video dengan Claude</span>
        </h1>
        <p class="hook-subtitle clip" id="hook-subtitle" data-start="0.8" data-duration="2.2" data-track-index="1">
          Percuma, open source, plug ke Claude Code
        </p>
        <div class="hook-underline clip" id="hook-underline" data-start="1.5" data-duration="1.5" data-track-index="2"></div>
      </div>
    </template>
  `;

  const template = host.querySelector('template');
  const fragment = template.content;

  // Clone the fragment contents into the host
  // Using importNode to properly clone DocumentFragment contents
  const clone = document.importNode(fragment, true);
  host.appendChild(clone);

  // Now find the root element
  const root = host.querySelector('#root');
  if (!root) {
    console.error('Root element not found in template for hook scene');
    return;
  }

  // GSAP Timeline for hook scene
  const tl = gsap.timeline({ paused: true });

  // Animate title lines
  tl.from('#hook-title .line1', {
    y: 100,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  }, 0)
  .from('#hook-title .line2', {
    y: 100,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out'
  }, 0.15)
  .from('#hook-subtitle', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: 'power2.out'
  }, 0.8)
  .from('#hook-underline', {
    scaleX: 0,
    duration: 0.5,
    ease: 'power2.out'
  }, 1.5);

  // Particle burst
  const particlesContainer = root.querySelector('#particles');
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particlesContainer.appendChild(particle);

    tl.to(particle, {
      x: (Math.random() - 0.5) * 400,
      y: (Math.random() - 0.5) * 400,
      scale: Math.random() * 2 + 0.5,
      opacity: [0, 1, 0],
      duration: 1.5,
      ease: 'power2.out'
    }, Math.random() * 0.5);
  }

  // Register timeline
  window.__timelines = window.__timelines || {};
  window.__timelines['hook'] = tl;

  timelineHook = tl;

  return tl;
}

export { timelineHook };