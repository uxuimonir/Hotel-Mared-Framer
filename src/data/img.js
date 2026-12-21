// Builds an Unsplash URL from the photo id embedded in the original Framer asset reference.
export function img(id, w = 2000, h) {
  const base = `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=entropy&q=85&w=${w}`;
  return h ? `${base}&h=${h}` : base;
}
