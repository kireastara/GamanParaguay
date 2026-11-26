// Genera las texturas procedurales del render 3D en un hilo aparte (no congela la página).
// Usa exactamente el mismo código que el visor (aq-r3d-mats.js) dibujando sobre OffscreenCanvas
// y devuelve los píxeles en bruto; el visor crea con ellos las mismas CanvasTexture de siempre.
self.document = { createElement: () => new OffscreenCanvas(1, 1) };

const PROPS = ['wrapS', 'wrapT', 'colorSpace', 'anisotropy', 'flipY', 'generateMipmaps', 'minFilter', 'magFilter', 'premultiplyAlpha', 'rotation', 'name'];

self.onmessage = async (e) => {
  try {
    const { makeTextures } = await import('./aq-r3d-mats.js?v=1');
    const T = makeTextures(!!e.data.low), seen = new Map(), texs = [], transfer = [];
    const enc = (v) => {
      if (v && v.isTexture) {
        if (seen.has(v)) return { __tex: seen.get(v) };
        const c = v.image, d = c.getContext('2d').getImageData(0, 0, c.width, c.height), p = {};
        PROPS.forEach(k => { p[k] = v[k]; });
        p.repeat = [v.repeat.x, v.repeat.y]; p.offset = [v.offset.x, v.offset.y]; p.center = [v.center.x, v.center.y];
        const id = texs.length; texs.push({ w: c.width, h: c.height, data: d.data, p }); transfer.push(d.data.buffer); seen.set(v, id);
        return { __tex: id };
      }
      if (v && v.isColor) return { __color: [v.r, v.g, v.b] };
      if (Array.isArray(v)) return v.map(enc);
      if (v && typeof v === 'object') { const o = {}; for (const k in v) o[k] = enc(v[k]); return o; }
      return v;
    };
    const tree = enc(T);
    self.postMessage({ ok: true, tree, texs }, transfer);
  } catch (err) {
    self.postMessage({ ok: false, error: String((err && err.message) || err) });
  }
};
