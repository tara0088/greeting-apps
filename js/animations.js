const CONFETTI_COLORS = ['#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#f43f5e'];
const CONFETTI_COUNT = 80;
const CONFETTI_DURATION = 2500;

const PARTY_POPPER_STREAMERS = 24;
const PARTY_POPPER_DURATION = 2200;

const BURST_RAYS = 16;
const BURST_DURATION = 1800;

/**
 * Clears the animation container and returns it. Ensures no overlap.
 * @param {HTMLElement} container
 */
export function clearAnimationContainer(container) {
  if (!container) return;
  container.innerHTML = '';
  container.classList.remove('confetti', 'party-popper', 'glow-burst');
}

/**
 * Runs confetti animation: many small falling pieces.
 * @param {HTMLElement} container
 */
export function runConfetti(container) {
  clearAnimationContainer(container);
  container.classList.add('confetti');

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < CONFETTI_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece particle';
    const size = 6 + Math.random() * 10;
    const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    const angle = (Math.PI * 2 * i) / CONFETTI_COUNT + Math.random() * 2;
    const velocity = 80 + Math.random() * 120;
    const vx = Math.cos(angle) * velocity * (0.5 + Math.random());
    const vy = -100 - Math.random() * 150;
    const rotation = (Math.random() - 0.5) * 720;

    el.style.cssText = `
      left: ${centerX}px;
      top: ${centerY}px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: ${Math.random() > 0.5 ? '2px' : '50%'};
      --vx: ${vx}px;
      --vy: ${vy}px;
      --rot: ${rotation}deg;
    `;

    container.appendChild(el);

    requestAnimationFrame(() => {
      el.style.transition = `transform ${CONFETTI_DURATION}ms cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity ${CONFETTI_DURATION}ms ease`;
      el.style.transform = `translate(var(--vx), var(--vy)) rotate(var(--rot))`;
      el.style.opacity = '0';
    });
  }

  setTimeout(() => clearAnimationContainer(container), CONFETTI_DURATION + 100);
}

/**
 * Party popper: streamers shooting from center.
 * @param {HTMLElement} container
 */
export function runPartyPopper(container) {
  clearAnimationContainer(container);
  container.classList.add('party-popper');

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < PARTY_POPPER_STREAMERS; i++) {
    const el = document.createElement('div');
    el.className = 'particle';
    const angle = (Math.PI * 2 * i) / PARTY_POPPER_STREAMERS + Math.random() * 0.5;
    const length = 80 + Math.random() * 120;
    const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    const dist = 200 + Math.random() * 250;
    const endX = centerX + Math.cos(angle) * dist;
    const endY = centerY + Math.sin(angle) * dist;

    el.style.cssText = `
      left: ${centerX}px;
      top: ${centerY}px;
      width: 4px;
      height: ${length}px;
      background: linear-gradient(to bottom, ${color}, transparent);
      border-radius: 2px;
      transform: rotate(${angle}rad);
      --end-x: ${endX - centerX}px;
      --end-y: ${endY - centerY}px;
    `;

    container.appendChild(el);

    requestAnimationFrame(() => {
      el.style.transition = `transform ${PARTY_POPPER_DURATION}ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity ${PARTY_POPPER_DURATION}ms ease`;
      el.style.transform = `rotate(${angle}rad) translate(var(--end-x), var(--end-y))`;
      el.style.opacity = '0';
    });
  }

  setTimeout(() => clearAnimationContainer(container), PARTY_POPPER_DURATION + 100);
}

/**
 * Glowing burst: radial rays expanding from center.
 * @param {HTMLElement} container
 */
export function runGlowingBurst(container) {
  clearAnimationContainer(container);
  container.classList.add('glow-burst');

  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < BURST_RAYS; i++) {
    const el = document.createElement('div');
    el.className = 'burst-ray particle';
    const angle = (Math.PI * 2 * i) / BURST_RAYS;
    const length = 400;
    const hue = (i * 22 + 260) % 360;

    el.style.cssText = `
      left: ${centerX}px;
      top: ${centerY}px;
      width: 8px;
      height: ${length}px;
      background: linear-gradient(to bottom, hsla(${hue}, 70%, 60%, 0.9), transparent);
      border-radius: 4px;
      transform: rotate(${angle}rad) translateY(-${length / 2}px);
      box-shadow: 0 0 20px hsla(${hue}, 70%, 60%, 0.6);
    `;

    container.appendChild(el);

    requestAnimationFrame(() => {
      const scaleEnd = 1.8;
      const translateEnd = -(length / 2) * scaleEnd;
      el.style.transition = `transform ${BURST_DURATION}ms cubic-bezier(0.33, 1, 0.68, 1), opacity ${BURST_DURATION}ms ease`;
      el.style.transform = `rotate(${angle}rad) translateY(${translateEnd}px) scaleY(${scaleEnd})`;
      el.style.opacity = '0';
    });
  }

  setTimeout(() => clearAnimationContainer(container), BURST_DURATION + 100);
}

const ANIMATIONS = [
  { name: 'confetti', run: runConfetti },
  { name: 'partyPopper', run: runPartyPopper },
  { name: 'glowBurst', run: runGlowingBurst },
];

/**
 * Picks one animation at random and runs it. Container is cleared first.
 * @param {HTMLElement} container
 */
export function runRandomAnimation(container) {
  const chosen = ANIMATIONS[Math.floor(Math.random() * ANIMATIONS.length)];
  chosen.run(container);
  return chosen.name;
}
