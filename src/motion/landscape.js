import fragment from "./lake.frag?raw";

const vertex = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0., 1.);
}`;

function renderer(gl, image) {
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  const destroy = () => {
    gl.deleteProgram(program);
    gl.deleteBuffer(buffer);
    gl.deleteTexture(texture);
  };

  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Using the static landscape.", gl.getProgramInfoLog(program));
    destroy();
    return null;
  }
  gl.useProgram(program);
  const position = gl.getAttribLocation(program, "position");
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(position);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

  const uniform = (name) => gl.getUniformLocation(program, name);
  const size = uniform("uSize");
  const tall = uniform("uPortrait");
  const pointer = uniform("uPointer");
  const ripple = uniform("uRipple");
  const time = uniform("uTime");
  const flight = uniform("uFlight");

  return {
    resize(width, height) {
      const { canvas } = gl;
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(1900000 / (width * height)));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1i(tall, window.innerWidth <= window.innerHeight);
    },
    draw(seconds, progress, x, y, drop) {
      gl.uniform1f(time, seconds);
      gl.uniform1f(flight, progress);
      gl.uniform2f(pointer, x, y);
      gl.uniform3f(ripple, drop.x, drop.z, seconds - drop.time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy,
  };
}

export function createLandscape(stage) {
  const layer = stage.querySelector(".landscape");
  const canvas = layer.querySelector("canvas");
  const image = layer.querySelector("img");
  const gl = canvas.getContext("webgl", { antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;

  let lake;
  let frame;
  let visible = false;
  let previous = 0;
  let seconds = 0;
  let progress = 0;
  const drop = { x: 0, z: 0, time: -10 };
  let x = 0, y = 0, targetX = 0, targetY = 0;
  function request() {
    if (!frame && lake && visible && !document.hidden && progress < 1) {
      frame = requestAnimationFrame(render);
    }
  }
  function render(now) {
    frame = null;
    const dt = Math.min((now - previous) / 1000, .05);
    if (dt > .031 || progress > 0 || seconds - drop.time < 1.6) {
      previous = now;
      seconds += dt;
      const ease = 1 - Math.exp(-dt * 4);
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      lake.draw(seconds, progress, x, y, drop);
      layer.classList.add("ready");
    }
    request();
  }
  function resize() {
    drop.time = -10;
    lake?.resize(stage.clientWidth, stage.clientHeight);
    request();
  }
  function init() {
    if (gl.isContextLost() || !image.naturalWidth) return;
    lake = renderer(gl, image);
    resize();
  }
  function lost(event) {
    event.preventDefault();
    cancelAnimationFrame(frame);
    frame = null;
    lake = null;
    layer.classList.remove("ready");
  }
  function move(event) {
    if (event.pointerType !== "mouse") return;
    targetX = 2 * event.clientX / window.innerWidth - 1;
    targetY = 1 - 2 * event.clientY / window.innerHeight;
    request();
  }
  function reset() { targetX = targetY = 0; }
  function ripple(event) {
    if (!lake || progress > .01 || event.target.closest("a, button, dialog")) return;
    const rect = stage.getBoundingClientRect();
    const tall = window.innerWidth <= window.innerHeight;
    // Intersect the pointer ray with the lake at the opening camera position.
    const depth = (event.clientY - rect.top) / rect.height - (tall ? .815 : .673);
    if (depth < .016) return;
    drop.z = ((tall ? .06 : .084) + y * .012 + .002 * Math.sin(seconds * .45)) / depth;
    drop.x = x * .022 + .003 * Math.sin(seconds * .32)
      + (event.clientX - rect.left - rect.width / 2) / rect.height * drop.z;
    drop.time = seconds;
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    request();
  });
  const sizes = new ResizeObserver(resize);
  sizes.observe(stage);
  intersection.observe(stage);
  stage.addEventListener("pointermove", move);
  stage.addEventListener("pointerleave", reset);
  stage.addEventListener("pointerdown", ripple);
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", init);
  document.addEventListener("visibilitychange", request);
  if (image.complete) init();
  else image.addEventListener("load", init, { once: true });

  return {
    seek(value) {
      progress = value;
      request();
    },
    destroy() {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      sizes.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", reset);
      stage.removeEventListener("pointerdown", ripple);
      document.removeEventListener("visibilitychange", request);
      image.removeEventListener("load", init);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", init);
      layer.classList.remove("ready");
      lake?.destroy();
    },
  };
}
