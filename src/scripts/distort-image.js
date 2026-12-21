// Vanilla custom-element port of the Framer "DistortImage" code component —
// same WebGL shader, same mouse-ripple / scroll-velocity / intro behaviour.
const VS =
  "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}";
const FS = `precision mediump float;
varying vec2 v;
uniform sampler2D t;
uniform vec2 m;
uniform float h;
uniform float intro;
uniform float time;
uniform float s;
uniform float vel;
uniform float kb;
uniform vec2 res;
uniform vec2 img;
void main(){
  vec2 uv = v;
  float ra = res.x/res.y;
  float ia = img.x/img.y;
  vec2 sc = ra > ia ? vec2(1., ia/ra) : vec2(ra/ia, 1.);
  vec2 d = uv - m; d.x *= ra;
  float dist = length(d);
  float f = smoothstep(.5, 0., dist) * h;
  vec2 c = (uv - .5) * sc * (1. - .05*h - .12*intro - .07*kb) + .5;
  c += normalize(d + 1e-5) * f * s * -.035 * sin(dist*22. - time*3.5);
  c.y += sin(uv.x*5. + time*1.4) * .012 * (vel + intro) * s;
  c.x += sin(uv.y*7. + time) * .02 * intro * s;
  float sh = (f*.007 + vel*.004 + intro*.01) * s;
  float r = texture2D(t, c + vec2(sh, 0.)).r;
  float g = texture2D(t, c).g;
  float b = texture2D(t, c - vec2(sh, 0.)).b;
  gl_FragColor = vec4(r, g, b, 1.);
}`;

class DistortImage extends HTMLElement {
  connectedCallback() {
    const src = this.getAttribute("src");
    const alt = this.getAttribute("alt") || "";
    const radius = this.getAttribute("radius") || "0";
    const strength = parseFloat(this.getAttribute("strength") || "1");
    const zoom = parseFloat(this.getAttribute("zoom") || "1");

    this.style.position = "relative";
    this.style.display = "block";
    this.style.overflow = "hidden";
    this.style.borderRadius = radius + "px";
    this.style.background = "#eaeae7";

    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.loading = this.getAttribute("eager") ? "eager" : "lazy";
    Object.assign(img.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      objectFit: "cover",
      opacity: "1",
      transition: "opacity .4s",
    });
    this.appendChild(img);

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    Object.assign(canvas.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      display: "block",
    });
    this.appendChild(canvas);

    if (!("IntersectionObserver" in window)) return;
    this._setup(canvas, img, src, strength, zoom);
  }

  _setup(canvas, imgEl, src, strength, zoom) {
    let gl = null,
      prog = null,
      tex = null,
      raf = 0,
      alive = true,
      io = null;

    try {
      gl =
        canvas.getContext("webgl", { alpha: true, antialias: true, failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext("experimental-webgl", { alpha: true, antialias: true });
      if (!gl) return;

      const mk = (type, code) => {
        const sh = gl.createShader(type);
        if (!sh) return null;
        gl.shaderSource(sh, code);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
        return sh;
      };
      const vs = mk(gl.VERTEX_SHADER, VS);
      const fs = mk(gl.FRAGMENT_SHADER, FS);
      if (!vs || !fs) return (gl = null);

      prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return (gl = null);
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      tex = gl.createTexture();
    } catch (e) {
      gl = null;
    }
    if (!gl || !prog || !tex) return;

    const U = (n) => gl.getUniformLocation(prog, n);
    let imgW = 1,
      imgH = 1;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let hover = 0,
      hoverT = 0,
      vel = 0,
      lastY = window.scrollY;
    const start = performance.now();
    let introStart = -1;

    try {
      io = new IntersectionObserver(
        (es) => {
          if (es[0] && es[0].isIntersecting && introStart < 0) introStart = performance.now();
        },
        { threshold: 0.2 }
      );
      io.observe(canvas);
    } catch (e) {
      introStart = start;
    }

    const im = new Image();
    im.crossOrigin = "anonymous";
    let ready = false;
    im.onload = () => {
      if (!alive || !gl) return;
      try {
        imgW = im.naturalWidth;
        imgH = im.naturalHeight;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
        ready = true;
        imgEl.style.opacity = "0";
        loop();
      } catch (e) {}
    };
    im.src = src;

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = (e.clientY - r.top) / r.height;
    };
    const onEnter = () => (hoverT = 1);
    const onLeave = () => (hoverT = 0);
    const onScroll = () => {
      const y = window.scrollY;
      vel = Math.min(1.5, vel + Math.abs(y - lastY) / 60);
      lastY = y;
    };
    this.addEventListener("pointermove", onMove);
    this.addEventListener("pointerenter", onEnter);
    this.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    canvas.addEventListener(
      "webglcontextlost",
      (e) => {
        e.preventDefault();
        alive = false;
        cancelAnimationFrame(raf);
      },
      false
    );

    const loop = () => {
      if (!alive || !gl) return;
      try {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = canvas.clientWidth * dpr,
          h = canvas.clientHeight * dpr;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        mouse.x += (mouse.tx - mouse.x) * 0.08;
        mouse.y += (mouse.ty - mouse.y) * 0.08;
        hover += (hoverT - hover) * 0.06;
        vel *= 0.92;
        const t = (performance.now() - start) / 1000;
        const intro =
          introStart < 0 ? 1 : Math.max(0, 1 - (performance.now() - introStart) / 1000 / 1.8);
        gl.uniform2f(U("m"), mouse.x, mouse.y);
        gl.uniform1f(U("h"), hover);
        gl.uniform1f(U("intro"), intro * intro);
        gl.uniform1f(U("time"), t);
        gl.uniform1f(U("s"), strength);
        gl.uniform1f(U("vel"), vel);
        gl.uniform1f(U("kb"), zoom * (0.5 + 0.5 * Math.sin(t * 0.18)));
        gl.uniform2f(U("res"), w, h);
        gl.uniform2f(U("img"), imgW, imgH);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        raf = requestAnimationFrame(loop);
      } catch (e) {
        alive = false;
        cancelAnimationFrame(raf);
      }
    };
  }
}

if (!customElements.get("distort-image")) {
  customElements.define("distort-image", DistortImage);
}
