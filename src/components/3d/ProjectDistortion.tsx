"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useFinePointer } from "@/hooks/useMediaQuery";

const VERT = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uHover;
  uniform vec2 uMouse;

  void main() {
    float dist = distance(vUv, uMouse);
    float ripple = sin(dist * 26.0 - uTime * 5.0) * exp(-dist * 4.5);
    float ring = smoothstep(0.32, 0.0, abs(dist - fract(uTime * 0.45) * 0.65));

    vec3 c1 = vec3(0.0, 0.898, 0.627);   // #00e5a0
    vec3 c2 = vec3(0.0, 0.659, 0.471);   // #00a878
    vec3 c3 = vec3(0.427, 1.0, 0.816);   // #6dffd0

    vec3 col = mix(c1, c2, vUv.x + ripple * 0.35);
    col = mix(col, c3, vUv.y * 0.6 + ring * 0.4);

    float alpha = uHover * (0.14 + abs(ripple) * 0.28 + ring * 0.12);
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Lightweight standalone WebGL ripple/distortion shader overlay for project cards.
 * Uses a single tiny 2-triangle quad per hovered card — no extra R3F Context overhead.
 */
export default function ProjectDistortion({
  hovered,
  mouse,
}: {
  hovered: boolean;
  mouse: { x: number; y: number };
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const hoveredRef = useRef(hovered);
  const mouseRef = useRef(mouse);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    mouseRef.current = mouse;
  }, [mouse]);

  useEffect(() => {
    if (!fine || reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "uTime");
    const uHover = gl.getUniformLocation(prog, "uHover");
    const uMouse = gl.getUniformLocation(prog, "uMouse");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let raf = 0;
    let hoverVal = 0;
    const start = performance.now();

    const render = () => {
      const target = hoveredRef.current ? 1 : 0;
      hoverVal += (target - hoverVal) * 0.1;

      if (hoverVal > 0.005 || hoveredRef.current) {
        if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
          canvas.width = Math.max(1, canvas.clientWidth);
          canvas.height = Math.max(1, canvas.clientHeight);
          gl.viewport(0, 0, canvas.width, canvas.height);
        }
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uTime, (performance.now() - start) / 1000);
        gl.uniform1f(uHover, hoverVal);
        gl.uniform2f(uMouse, mouseRef.current.x, 1 - mouseRef.current.y);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [fine, reduced]);

  if (!fine || reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    />
  );
}
