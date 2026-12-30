import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { painter } from '../src/native/native';
import { detailPixels, noisePixels } from '../src/render/textures';

const load = () => painter(new WebAssembly.Instance(new WebAssembly.Module(readFileSync(new URL('../src/native/textures.wasm', import.meta.url))), {}));
const furthest = (a, b) => { let d = 0; for (let i = 0; i < a.length; i++) d = Math.max(d, Math.abs(a[i] - b[i])); return d; };

describe('the Blood module', () => {
  it('paints the same surfaces as the TypeScript fallback', () => {
    const paint = load(), detail = detailPixels(), noise = noisePixels();
    // one step of 255 apart at most: rounding in the last digit
    expect(furthest(paint('gle_detail', detail.length), detail)).toBeLessThanOrEqual(1);
    expect(furthest(paint('gle_noise', noise.length), noise)).toBeLessThanOrEqual(1);
  });
  it('refuses a wrong size', () => { expect(load()('gle_detail', 100)).toBeNull(); });
});
