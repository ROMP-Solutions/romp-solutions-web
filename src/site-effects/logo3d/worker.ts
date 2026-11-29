/**
 * Worker 3D loga (vzor: scripts/core/worker.ts). 'caps' zkusí WebGL na OffscreenCanvas(1, 1)
 * s failIfMajorPerformanceCaveat a odmítne softwarový renderer; teprve 'init' stáhne three.js (scene.ts).
 */
import type { SceneApi } from './scene';

const post = (m: unknown) => (self as unknown as { postMessage: (m: unknown) => void }).postMessage(m);
let scene: SceneApi | null = null;
let pending: unknown = null;

function caps(): { ok: boolean; reason?: string } {
  try {
    if (typeof OffscreenCanvas === 'undefined') return { ok: false, reason: 'no-offscreen' };
    const c = new OffscreenCanvas(1, 1);
    const opts = { failIfMajorPerformanceCaveat: true };
    const gl = (c.getContext('webgl2', opts) || c.getContext('webgl', opts)) as WebGLRenderingContext | null;
    if (!gl) return { ok: false, reason: 'no-webgl' };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)) return { ok: false, reason: 'software' };
    return { ok: true };
  } catch {
    return { ok: false, reason: 'no-webgl' };
  }
}

self.onmessage = async (e: MessageEvent) => {
  const m = e.data;
  if (m.type === 'caps') { post({ type: 'caps', ...caps() }); return; }
  if (m.type === 'init') {
    try {
      const { startScene } = await import('./scene');
      scene = startScene(m, post);
      if (pending) scene.state(pending as Parameters<SceneApi['state']>[0]);
    } catch (err) {
      post({ type: 'error', message: String((err as Error)?.message ?? err) });
    }
    return;
  }
  if (m.type === 'state') { if (scene) scene.state(m); else pending = m; }
};
