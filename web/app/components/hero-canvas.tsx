"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_texCoord;
  void main() {
      gl_Position = vec4(a_position, 0.0, 1.0);
      v_texCoord = a_position * 0.5 + 0.5;
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_texCoord;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec3 u_bg;
  uniform vec3 u_line;

  void main() {
      vec2 uv = v_texCoord;

      // Create a technical grid effect
      vec2 grid = fract(uv * 40.0 + 0.1 * sin(u_time * 0.5));
      float line = smoothstep(0.0, 0.05, grid.x) * smoothstep(1.0, 0.95, grid.x) *
                   smoothstep(0.0, 0.05, grid.y) * smoothstep(1.0, 0.95, grid.y);

      // Kinetic pulse
      float pulse = 0.5 + 0.5 * sin(u_time * 0.8 - length(uv - 0.5) * 5.0);

      // Themed from CSS custom properties. These were hardcoded to a deep
      // blue and "Surface White", and the shader writes alpha 1.0 — so in
      // dark mode it painted an opaque near-white sheet across the whole
      // hero and the light headline text vanished into it.
      vec3 finalColor = mix(u_bg, u_line, (1.0 - line) * 0.05 * pulse);

      // Subtle flowing noise
      float noise = sin(uv.x * 10.0 + u_time) * cos(uv.y * 10.0 + u_time);
      finalColor += u_line * noise * 0.02;

      gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function createShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  // Without this check a bad shader silently produced a blank canvas.
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("HeroCanvas shader failed:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl");
    if (!gl) return;

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("HeroCanvas link failed:", gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = [
      -1.0, -1.0,
       1.0, -1.0,
      -1.0,  1.0,
      -1.0,  1.0,
       1.0, -1.0,
       1.0,  1.0,
    ];
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const timeLocation = gl.getUniformLocation(program, "u_time");
    const resolutionLocation = gl.getUniformLocation(program, "u_resolution");
    const bgLocation = gl.getUniformLocation(program, "u_bg");
    const lineLocation = gl.getUniformLocation(program, "u_line");

    /* Resolve a themed hex token to normalised RGB for the shader. */
    function readColor(token: string, fallback: [number, number, number]) {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue(token)
        .trim();
      const hex = /^#([0-9a-f]{6})$/i.exec(raw);
      if (!hex) return fallback;
      const n = parseInt(hex[1], 16);
      return [
        ((n >> 16) & 255) / 255,
        ((n >> 8) & 255) / 255,
        (n & 255) / 255,
      ] as [number, number, number];
    }

    let bg = readColor("--color-hero-base", [0.98, 0.97, 1.0]);
    let line = readColor("--color-hero-line", [0.0, 0.24, 0.7]);

    function resizeCanvasToDisplaySize(canvas: HTMLCanvasElement) {
      // Back the canvas at device resolution; the CSS box stays the same.
      // Sizing by clientWidth alone rendered soft on every HiDPI screen.
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(canvas.clientWidth * dpr);
      const height = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    }

    let animationFrameId = 0;
    const startTime = Date.now();

    function draw(elapsedSeconds: number) {
      if (!canvas || !gl) return;
      resizeCanvasToDisplaySize(canvas);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform1f(timeLocation, elapsedSeconds);
      gl.uniform3f(bgLocation, bg[0], bg[1], bg[2]);
      gl.uniform3f(lineLocation, line[0], line[1], line[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    function render() {
      draw((Date.now() - startTime) * 0.001);
      animationFrameId = requestAnimationFrame(render);
    }

    /*
     * Three reasons to paint once and stop rather than run the loop:
     *
     *  - the visitor asked for reduced motion;
     *  - a phone-sized viewport, where a decorative rAF shader is pure battery
     *    cost on the device least able to afford it, and the backdrop is
     *    mostly hidden behind the hero content anyway;
     *  - a low-memory device, which `deviceMemory` reports where supported.
     *
     * A single frame still gives the texture, so nothing looks broken.
     */
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const smallViewport = window.matchMedia("(max-width: 767px)").matches;
    const lowMemory =
      typeof (navigator as Navigator & { deviceMemory?: number })
        .deviceMemory === "number" &&
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory! <= 4;

    const staticOnly = reduceMotion || smallViewport || lowMemory;

    if (staticOnly) {
      draw(0);
    } else {
      render();
    }

    /*
     * Rotating a phone, or dragging a desktop window narrow, crosses the
     * breakpoint. Re-evaluate so the loop starts or stops to match rather
     * than being decided once at mount.
     */
    const widthQuery = window.matchMedia("(max-width: 767px)");
    function onWidthChange() {
      const nowStatic = reduceMotion || widthQuery.matches || lowMemory;
      cancelAnimationFrame(animationFrameId);
      if (nowStatic) {
        draw(0);
      } else {
        render();
      }
    }
    widthQuery.addEventListener("change", onWidthChange);

    /* The theme toggle rewrites the class on <html>; re-resolve the tokens and
     * repaint, which matters most under reduced motion where nothing redraws. */
    const themeObserver = new MutationObserver(() => {
      bg = readColor("--color-hero-base", bg);
      line = readColor("--color-hero-line", line);
      if (staticOnly) draw(0);
    });
    themeObserver.observe(document.documentElement, {
      attributeFilter: ["class"],
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      widthQuery.removeEventListener("change", onWidthChange);
      themeObserver.disconnect();
      // Contexts are capped per-document (~16). Without an explicit release,
      // navigating to and from this route repeatedly exhausts them and the
      // canvas silently stops rendering.
      gl.deleteBuffer(positionBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      // Only release the context when the canvas is actually going away.
      // StrictMode's dev-only remount reuses this same element, and
      // getContext() hands back the very context we just killed — a lost
      // context cannot be revived, so every later shader compile fails with a
      // null info log. On a real unmount React has already detached the node
      // by the time this cleanup runs.
      if (!canvas.isConnected) {
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      }
    };
  }, []);

  return <canvas aria-hidden id="hero-canvas" ref={canvasRef} />;
}
