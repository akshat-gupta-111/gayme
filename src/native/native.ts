/** The Blood module (native/textures.blood), built to WebAssembly by `npm run native`. */
import url from './textures.wasm?url&no-inline';

interface Exports {
  memory: WebAssembly.Memory;
  blood_alloc(size: number, align: number): number; blood_free(at: number, size: number): void;
  gle_detail(at: number, size: number): number; gle_noise(at: number, size: number): number;
}
export type Pattern = 'gle_detail' | 'gle_noise';
export type Painter = (what: Pattern, size: number) => Uint8Array<ArrayBuffer> | null;

/** Null from the painter means: use the TypeScript version. */
export function painter(instance: WebAssembly.Instance): Painter {
  const e = instance.exports as unknown as Exports;
  return (what, size) => {
    try {
      const at = e.blood_alloc(size, 16) >>> 0; if (!at) return null;
      // the memory may have grown during the call, so look at it afterwards
      const done = e[what](at, size) === 1, out = done ? new Uint8Array(e.memory.buffer, at, size).slice() : null; e.blood_free(at, size); return out as Uint8Array<ArrayBuffer> | null;
    } catch { return null; }
  };
}

let paint: Painter = () => null;
/** Old browsers and lockdown modes have no WebAssembly; they keep the slower route. */
async function load(): Promise<void> {
  try { paint = painter((await WebAssembly.instantiateStreaming(fetch(url))).instance); } catch (e) { console.warn('native textures unavailable', e); }
}
let loading: Promise<void> | undefined;
/** Start the download, next to the engine's own. `textures.ts` waits for it. */
export const loadNative = (): void => { loading ??= load(); };
export const nativeReady = (): Promise<void> => loading ?? Promise.resolve();
export const native: Painter = (what, size) => paint(what, size);
