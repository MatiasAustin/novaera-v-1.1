"use client";

import React, { useEffect, useRef } from "react";

export type BackdropType = "crumb" | "velapay" | "kor" | "mono" | "alba" | "shun";

interface BrandUniverseCanvasProps {
  type: BackdropType;
  brandBg: string;
  brandInk: string;
  pointer?: { x: number; y: number }; // normalized -1..1
  interactive?: boolean;
  className?: string;
}

/**
 * Per-brand interactive 2D/3D-projected Canvas backdrop engine.
 * Zero external WebGL overhead per card, pauses automatically when offscreen,
 * and responds to cursor coordinates or trackball drag.
 */
export const BrandUniverseCanvas: React.FC<BrandUniverseCanvasProps> = ({
  type,
  brandBg,
  brandInk,
  pointer,
  interactive = false,
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0 });
  const dragRef = useRef({ active: false, rotX: 0.25, rotY: 0.35, lastX: 0, lastY: 0 });

  useEffect(() => {
    if (pointer) {
      pointerRef.current.tx = pointer.x;
      pointerRef.current.ty = pointer.y;
    }
  }, [pointer]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let visible = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerRef.current.tx = nx;
      pointerRef.current.ty = ny;

      if (dragRef.current.active) {
        dragRef.current.rotY += (e.clientX - dragRef.current.lastX) * 0.008;
        dragRef.current.rotX += (e.clientY - dragRef.current.lastY) * 0.008;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      dragRef.current.active = true;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
    };

    const onPointerUp = () => {
      dragRef.current.active = false;
    };

    if (interactive) {
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointerup", onPointerUp);
    }

    const start = performance.now();

    const project3D = (
      x: number,
      y: number,
      z: number,
      rx: number,
      ry: number,
      w: number,
      h: number,
      fov = 420
    ) => {
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const cx = Math.cos(rx);
      const sx = Math.sin(rx);

      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;

      const scale = fov / (fov + z2 + 260);
      return {
        x: w * 0.5 + x1 * scale,
        y: h * 0.5 + y2 * scale,
        z: z2,
        scale,
      };
    };

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!visible) return;

      const t = reduced ? 0 : (now - start) * 0.001;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      // Smooth pointer lerp
      const p = pointerRef.current;
      p.vx = (p.tx - p.x) * 0.08;
      p.vy = (p.ty - p.y) * 0.08;
      p.x += p.vx;
      p.y += p.vy;

      // Fill base brand background
      ctx.fillStyle = brandBg;
      ctx.fillRect(0, 0, w, h);

      const ry = dragRef.current.rotY + p.x * 0.65 + t * 0.35;
      const rx = dragRef.current.rotX + p.y * 0.45 + Math.sin(t * 0.6) * 0.12;

      if (type === "crumb") {
        // 3D layered laminated pastry/bakery cards in Cobalt & Cultured Butter
        const layers = 7;
        const size = Math.min(w, h) * 0.34;
        for (let i = 0; i < layers; i++) {
          const z = (i - layers / 2) * 26;
          const twist = i * 0.14 + Math.sin(t + i * 0.4) * 0.08;
          const pts = [
            [-size, -size * 0.72, z],
            [size, -size * 0.72, z],
            [size, size * 0.72, z],
            [-size, size * 0.72, z],
          ].map(([x, y, zz]) => {
            const ct = Math.cos(twist);
            const st = Math.sin(twist);
            return project3D(
              x * ct - y * st,
              x * st + y * ct,
              zz,
              rx,
              ry,
              w,
              h
            );
          });

          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          pts.slice(1).forEach((pt) => ctx.lineTo(pt.x, pt.y));
          ctx.closePath();
          ctx.fillStyle =
            i === layers - 1
              ? "#FAF3E0"
              : `rgba(250, 243, 224, ${0.12 + i * 0.09})`;
          ctx.fill();
          ctx.strokeStyle = "rgba(250, 243, 224, 0.5)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      } else if (type === "velapay") {
        // Anodized 3D metallic corporate card + luminous ultraviolet sweep
        const gx = w * (0.5 + p.x * 0.25);
        const gy = h * (0.5 + p.y * 0.25);
        const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, Math.max(w, h) * 0.65);
        grad.addColorStop(0, "rgba(139, 92, 246, 0.45)");
        grad.addColorStop(0.5, "rgba(76, 29, 149, 0.16)");
        grad.addColorStop(1, "rgba(18, 11, 41, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        const cw = Math.min(w, h) * 0.42;
        const ch = cw * 0.63;
        const corners = [
          [-cw, -ch, 0],
          [cw, -ch, 0],
          [cw, ch, 0],
          [-cw, ch, 0],
        ].map(([x, y, z]) => project3D(x, y, z, rx, ry, w, h));

        ctx.beginPath();
        ctx.moveTo(corners[0].x, corners[0].y);
        corners.slice(1).forEach((pt) => ctx.lineTo(pt.x, pt.y));
        ctx.closePath();

        const cardGrad = ctx.createLinearGradient(
          corners[0].x,
          corners[0].y,
          corners[2].x,
          corners[2].y
        );
        cardGrad.addColorStop(0, "#1E1B4B");
        cardGrad.addColorStop(0.5, "#312E81");
        cardGrad.addColorStop(1, "#09090B");
        ctx.fillStyle = cardGrad;
        ctx.fill();
        ctx.strokeStyle = "rgba(196, 181, 253, 0.65)";
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Orbiting settlement ring
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.12) {
          const r = cw * 1.32;
          const pt = project3D(
            Math.cos(a) * r,
            Math.sin(a) * r * 0.35,
            Math.sin(a) * r,
            rx * 0.8,
            ry * 1.2,
            w,
            h
          );
          if (a === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = "rgba(167, 139, 250, 0.45)";
        ctx.lineWidth = 1;
        ctx.stroke();
      } else if (type === "kor") {
        // Kinetic 3D perspective horizon speed grid in Signal Burnt Orange
        const horizon = h * (0.46 + p.y * 0.12);
        const vpX = w * (0.5 + p.x * 0.25);

        ctx.strokeStyle = "rgba(255, 247, 237, 0.32)";
        ctx.lineWidth = 1;

        for (let i = -10; i <= 10; i++) {
          ctx.beginPath();
          ctx.moveTo(vpX, horizon);
          ctx.lineTo(vpX + i * (w * 0.14), h + 40);
          ctx.stroke();
        }

        const speed = (t * 0.9) % 1;
        for (let r = 0; r < 14; r++) {
          const prog = ((r + speed) / 14) ** 2.1;
          const y = horizon + prog * (h - horizon);
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.strokeStyle = `rgba(255, 247, 237, ${0.12 + prog * 0.45})`;
          ctx.stroke();
        }

        // Floating kinetic chevron prism
        const s = Math.min(w, h) * 0.24;
        const pts = [
          [0, -s, 0],
          [s * 1.1, 0, s * 0.4],
          [0, s * 0.55, 0],
          [-s * 1.1, 0, -s * 0.4],
        ].map(([x, y, z]) => project3D(x, y, z, rx * 0.5, ry * 1.1, w, h));

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        pts.slice(1).forEach((pt) => ctx.lineTo(pt.x, pt.y));
        ctx.closePath();
        ctx.fillStyle = "rgba(255, 247, 237, 0.9)";
        ctx.fill();
      } else if (type === "mono") {
        // Architectural travertine monoliths casting soft shifting daylight
        const count = 5;
        const spacing = w / (count + 1);
        for (let i = 0; i < count; i++) {
          const cx = spacing * (i + 1) + p.x * (i - 2) * 14;
          const mw = spacing * 0.44;
          const mh = h * (0.48 + (i % 2) * 0.16);
          const my = (h - mh) * 0.5 + Math.sin(t * 0.8 + i) * 8 + p.y * 12;

          // Cast architectural shadow
          ctx.fillStyle = "rgba(23, 23, 23, 0.1)";
          ctx.beginPath();
          ctx.moveTo(cx - mw / 2, my + mh);
          ctx.lineTo(cx + mw / 2, my + mh);
          ctx.lineTo(cx + mw / 2 + 55 + p.x * 30, my + mh + 45);
          ctx.lineTo(cx - mw / 2 + 55 + p.x * 30, my + mh + 45);
          ctx.closePath();
          ctx.fill();

          // Monolith face
          ctx.fillStyle = i === 2 ? "#171717" : "#F5F2EC";
          ctx.fillRect(cx - mw / 2, my, mw, mh);
          ctx.strokeStyle = "rgba(23, 23, 23, 0.25)";
          ctx.lineWidth = 1;
          ctx.strokeRect(cx - mw / 2, my, mw, mh);
        }
      } else if (type === "alba") {
        // 3D folded origami octahedron in warm stone & coral edge
        const r = Math.min(w, h) * 0.34;
        const verts = [
          [0, -r, 0],
          [r, 0, 0],
          [0, 0, r],
          [-r, 0, 0],
          [0, 0, -r],
          [0, r, 0],
        ].map(([x, y, z]) => project3D(x, y, z, rx, ry, w, h));

        const faces = [
          [0, 1, 2],
          [0, 2, 3],
          [0, 3, 4],
          [0, 4, 1],
          [5, 2, 1],
          [5, 3, 2],
          [5, 4, 3],
          [5, 1, 4],
        ];

        faces
          .map((f, idx) => ({
            f,
            idx,
            z: (verts[f[0]].z + verts[f[1]].z + verts[f[2]].z) / 3,
          }))
          .sort((a, b) => b.z - a.z)
          .forEach(({ f, idx }) => {
            ctx.beginPath();
            ctx.moveTo(verts[f[0]].x, verts[f[0]].y);
            ctx.lineTo(verts[f[1]].x, verts[f[1]].y);
            ctx.lineTo(verts[f[2]].x, verts[f[2]].y);
            ctx.closePath();
            ctx.fillStyle =
              idx % 2 === 0
                ? "rgba(245, 239, 232, 0.16)"
                : "rgba(242, 106, 85, 0.22)";
            ctx.fill();
            ctx.strokeStyle = "rgba(245, 239, 232, 0.55)";
            ctx.lineWidth = 1;
            ctx.stroke();
          });
      } else {
        // Shun Omakase: Zen concentric ripples & fine vermilion counter arc
        const cx = w * (0.5 + p.x * 0.15);
        const cy = h * (0.5 + p.y * 0.15);
        const maxR = Math.min(w, h) * 0.44;
        for (let i = 1; i <= 9; i++) {
          const rad = ((i / 9 + (t * 0.08) % (1 / 9)) % 1) * maxR;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle =
            i % 3 === 0
              ? "rgba(242, 106, 85, 0.55)"
              : `rgba(244, 244, 245, ${0.08 + (1 - rad / maxR) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Subtle architectural corner crosshair tick
      ctx.strokeStyle = brandInk;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 8, h * 0.5);
      ctx.lineTo(w * 0.5 + 8, h * 0.5);
      ctx.moveTo(w * 0.5, h * 0.5 - 8);
      ctx.lineTo(w * 0.5, h * 0.5 + 8);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      if (interactive) {
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, [type, brandBg, brandInk, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`block w-full h-full ${interactive ? "cursor-grab active:cursor-grabbing" : ""} ${className}`}
    />
  );
};
