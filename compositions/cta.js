/**
 * Scene: CTA/Outro (20-30s)
 * Purpose: Call to action, branding
 */

let timelineCta = null;

export function initCta(parent = null, offset = 0) {
  const host = document.getElementById('scene-cta');
  if (!host) return;

  host.innerHTML = `
    <template>
      <style>
        .scene-host #root { width: 100%; height: 100%; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; }
        .cta-bg { position: absolute; inset: 0; background: linear-gradient(135deg, var(--bg-dark) 0%, #1e1b4b 100%); }
        .cta-grid { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-bottom: 40px; }
        .cta-item { text-align: center; }
        .cta-icon { font-size: 48px; margin-bottom: 16px; }
        .cta-label { font-size: 20px; color: var(--text-secondary); }
        .cta-value { font-size: 32px; font-weight: 700; color: var(--brand-accent); margin-top: 4px; }
        .cta-main { position: relative; text-align: center; max-width: 800px; }
        .cta-headline { font-size: clamp(36px, 4vw, 64px); font-weight: 800; line-height: 1.2; margin-bottom: 24px; }
        .cta-headline .highlight { color: var(--brand-accent); }
        .cta-subtext { font-size: 24px; color: var(--text-secondary); margin-bottom: 40px; }
        .cta-buttons { display: flex; gap: 24px; justify-content: center; flex-wrap: wrap; }
        .cta-btn { padding: 16px 40px; border-radius: 12px; font-size: 20px; font-weight: 600; text-decoration: none; transition: transform 0.2s; }
        .cta-btn.primary { background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary)); color: white; }
        .cta-btn.secondary { background: transparent; border: 2px solid var(--brand-primary); color: var(--brand-primary); }
        .cta-footer { position: relative; margin-top: 60px; font-size: 16px; color: var(--text-muted); }
        .cta-footer a { color: var(--brand-secondary); text-decoration: none; }
      </style>
      <div id="root">
        <div class="cta-bg"></div>

        <div class="cta-grid clip" id="cta-stats" data-start="20" data-duration="10" data-track-index="0">
          <div class="cta-item">
            <div class="cta-icon">🛠️</div>
            <div class="cta-label">SKILLS</div>
            <div class="cta-value">3</div>
          </div>
          <div class="cta-item">
            <div class="cta-icon">💰</div>
            <div class="cta-label">HARGA</div>
            <div class="cta-value">$0</div>
          </div>
          <div class="cta-item">
            <div class="cta-icon">🔓</div>
            <div class="cta-label">LISEN</div>
            <div class="cta-value">MIT</div>
          </div>
        </div>

        <div class="cta-main clip" id="cta-main" data-start="21" data-duration="9" data-track-index="1">
          <h1 class="cta-headline">
            Mulakan bina video<br>
            <span class="highlight">hari ini</span>
          </h1>
          <p class="cta-subtext">Tiga skill percuma. Satu workflow. Peluang tak terhad.</p>
          <div class="cta-buttons">
            <a href="https://github.com/bradautomates/claude-video" class="cta-btn primary" target="_blank">Dapatkan Skills</a>
            <a href="https://github.com/debpalash/VoiceStudio" class="cta-btn secondary" target="_blank">VoiceStudio</a>
          </div>
        </div>

        <div class="cta-footer clip" id="cta-footer" data-start="25" data-duration="5" data-track-index="2">
          Dibina dengan <a href="https://github.com/heygen-com/hyperframes">HyperFrames</a> •
          Ditenagai oleh <a href="https://github.com/anthropics/claude-code">Claude Code</a> •
          Suara oleh <a href="https://github.com/debpalash/VoiceStudio">VoiceStudio</a>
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
    console.error('Root element not found in template for CTA scene');
    return;
  }

  const tl = gsap.timeline({ paused: true });

  // Stats grid entrance
  tl.from('#cta-stats .cta-item', {
    y: 50,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power2.out'
  }, 0)
  .from('#cta-stats .cta-value', {
    scale: 0,
    duration: 0.4,
    stagger: 0.1,
    ease: 'elastic.out(1, 0.5)'
  }, 0.2);

  // Main CTA
  tl.from('#cta-main .cta-headline', {
    y: 40,
    opacity: 0,
    duration: 0.7,
    ease: 'power3.out'
  }, 1)
  .from('#cta-main .cta-subtext', {
    y: 20,
    opacity: 0,
    duration: 0.5,
    ease: 'power2.out'
  }, 1.3)
  .from('#cta-main .cta-btn', {
    y: 30,
    opacity: 0,
    duration: 0.5,
    stagger: 0.15,
    ease: 'back.out(1.5)'
  }, 1.6);

  // Footer
  tl.from('#cta-footer', {
    opacity: 0,
    duration: 0.5,
    ease: 'power2.out'
  }, 5);

  // Pulse animation on primary button
  tl.to('#cta-main .cta-btn.primary', {
    scale: 1.05,
    duration: 0.8,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: 3
  }, 3);

  if (parent) {
    parent.add(tl, offset);
    // A paused child timeline does not follow a paused parent's playhead,
    // so leave the child running and let the root timeline drive it.
    tl.play();
  } else {
    window.__timelines = window.__timelines || {};
    window.__timelines['cta'] = tl;
  }

  timelineCta = tl;

  return tl;
}

export { timelineCta };