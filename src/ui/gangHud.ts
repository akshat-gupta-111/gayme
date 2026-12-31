import type { Fight } from '../sim/fight';
import type { Side } from '../sim/types';

/** What the attacks of the gang do to the player's own screen: too much sunshine, or no light at all. Only opacity changes, and only when it has to. */
export class GangHud {
  private sun = document.createElement('i'); private dark = document.createElement('i'); private was = [0, 0];
  constructor() { this.sun.className = 'dazzle'; this.dark.className = 'gloom'; document.querySelector('#ui')!.prepend(this.sun, this.dark); }
  tick(f: Fight | null, you: Side): void {
    const p = f && f.phase === 'fight' && !f.scene ? f.fighters[you] : null, set = (i: number, el: HTMLElement, k: number): void => { const q = Math.round(k * 20) / 20; if (q !== this.was[i]) { this.was[i] = q; el.style.opacity = String(q); } };
    set(0, this.sun, p ? Math.min(1, p.blind * 1.6) : 0); set(1, this.dark, p ? Math.min(1, p.dark * 2) : 0);
  }
}
