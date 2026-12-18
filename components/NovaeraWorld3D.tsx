"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { useTheme } from "./ThemeContext";

interface PillarArtifact {
  id: string;
  index: string;
  title: string;
  discipline: string;
  summary: string;
  metric: string;
  href: string;
  ctaLabel: string;
}

const PILLAR_ARTIFACTS: PillarArtifact[] = [
  {
    id: "identity",
    index: "01",
    title: "Identity Prism",
    discipline: "Brand Systems",
    summary:
      "Unmistakable wordmarks, packaging, and art direction that separate category leaders from lookalike competitors.",
    metric: "35+ brand worlds shipped",
    href: "/work/crumb-and-co",
    ctaLabel: "Inspect Crumb & Co.",
  },
  {
    id: "flagship",
    index: "02",
    title: "Digital Monolith",
    discipline: "Flagship Websites",
    summary:
      "Conversion-engineered Next.js storefronts, interactive calculators, and direct reservation platforms built for speed.",
    metric: "4.4% CFO conversion lift",
    href: "/work/velapay",
    ctaLabel: "Inspect VelaPay",
  },
  {
    id: "creator",
    index: "03",
    title: "Creator Orbit",
    discipline: "Creator Systems",
    summary:
      "Regional creator sourcing, paid partnership whitelisting, and community drops across Singapore and Indonesia.",
    metric: "5.2x blended creator ROAS",
    href: "/work/kor-running",
    ctaLabel: "Inspect KŌR",
  },
  {
    id: "growth",
    index: "04",
    title: "Retention Core",
    discipline: "Growth & CRM",
    summary:
      "Automated WhatsApp clubs, direct booking concierges, and full-funnel attribution that turn attention into owned revenue.",
    metric: "92% suite occupancy",
    href: "/work/mono-wellness",
    ctaLabel: "Inspect MONO",
  },
];

/**
 * Generates a high-resolution procedural spherical texture matching the official NEW NOVAERA logo:
 * - Matte mineral-grained sphere (#1B1919 dark mineral in light mode; #FAF9EE warm cream in dark mode)
 * - Sweeping diagonal S-curve tricolor wave ribbons (#C36365 Terracotta Rose, #6B60CC Periwinkle Violet, #3930B8 Royal Indigo, #CC5F61 Coral Rose)
 *   separated by crisp architectural hairline gaps.
 */
function createNovaeraPlanetTexture(isDark: boolean): THREE.CanvasTexture {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Base mineral sphere fill
  const baseColor = isDark ? "#F9F8EC" : "#1B1919";
  const gapColor = isDark ? "#1B1919" : "#FFFFFF";
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, w, h);

  // Subtle organic stone/mineral grain matching the Figma planet texture
  const grainCount = 42000;
  for (let i = 0; i < grainCount; i++) {
    const gx = Math.random() * w;
    const gy = Math.random() * h;
    const r = 1 + Math.random() * 2.2;
    ctx.fillStyle = isDark
      ? `rgba(210, 204, 180, ${0.06 + Math.random() * 0.08})`
      : `rgba(74, 72, 56, ${0.08 + Math.random() * 0.14})`;
    ctx.fillRect(gx, gy, r, r);
  }

  // Draw the signature flowing tricolor wave bands across the upper-right hemisphere
  const drawWaveBand = (offsetY: number, bandWidth: number, color: string) => {
    ctx.save();
    ctx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      const u = x / w;
      const wave =
        offsetY +
        Math.sin(u * Math.PI * 2 + 0.6) * 115 +
        Math.cos(u * Math.PI * 4 - 0.5) * 34;
      if (x === 0) ctx.moveTo(x, wave);
      else ctx.lineTo(x, wave);
    }
    ctx.lineWidth = bandWidth;
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();
  };

  // White/dark crisp separator borders + official Figma hex ribbons
  drawWaveBand(385, 86, gapColor);
  drawWaveBand(385, 62, "#C36365"); // Terracotta Rose

  drawWaveBand(295, 82, gapColor);
  drawWaveBand(295, 58, "#6B60CC"); // Periwinkle Violet

  drawWaveBand(208, 82, gapColor);
  drawWaveBand(208, 58, "#3930B8"); // Royal Indigo

  drawWaveBand(126, 72, gapColor);
  drawWaveBand(126, 48, "#CC5F61"); // Coral Rose

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * Creates a crisp 3D extruded 4-point star matching Star 1 in the official new Novaera logo.
 */
function createFourPointStarGeometry(outerR = 0.42, innerR = 0.11, depth = 0.1) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / 4;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.quadraticCurveTo(0, 0, x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

export const NovaeraWorld3D: React.FC = () => {
  const { theme } = useTheme();
  const mountRef = useRef<HTMLDivElement>(null);

  const [entered, setEntered] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [selected, setSelected] = useState<PillarArtifact | null>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const controlsRef = useRef({
    targetRotY: -0.45,
    targetRotX: 0.16,
    zoom: 7.4,
    wireframe: false,
  });

  useEffect(() => {
    controlsRef.current.wireframe = wireframe;
  }, [wireframe]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const isDark = theme === "dark";
    scene.background = new THREE.Color(isDark ? 0x111010 : 0xf3f2f0);

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.35, controlsRef.current.zoom);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio Lighting Rig
    const ambient = new THREE.AmbientLight(0xffffff, isDark ? 0.78 : 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const indigoRim = new THREE.DirectionalLight(0x3930b8, 1.6);
    indigoRim.position.set(-7, 4, -5);
    scene.add(indigoRim);

    const roseFill = new THREE.PointLight(0xcc5f61, 1.35, 22);
    roseFill.position.set(5, -4, 5);
    scene.add(roseFill);

    // Master sculptural group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const allToggleMats: THREE.Material[] = [];

    // 1. CENTERPIECE: Official NEW NOVAERA Orbital Planet Sphere
    const planetTexture = createNovaeraPlanetTexture(isDark);
    const planetMat = new THREE.MeshPhysicalMaterial({
      map: planetTexture,
      roughness: 0.48,
      metalness: 0.12,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
    });
    allToggleMats.push(planetMat);

    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(1.48, 64, 64),
      planetMat
    );
    planet.rotation.z = -0.22;
    rootGroup.add(planet);

    // 2. Signature Diagonal Sweeping Orbital Ring (matches the new Novaera logo ring)
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0xffffff : 0x1b1919,
      roughness: 0.22,
      metalness: 0.55,
      clearcoat: 0.7,
    });
    allToggleMats.push(ringMat);

    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.22, 0.11, 24, 140),
      ringMat
    );
    orbitRing.scale.set(1.0, 1.18, 0.45);
    orbitRing.rotation.x = Math.PI * 0.32;
    orbitRing.rotation.y = -Math.PI * 0.28;
    orbitRing.rotation.z = Math.PI * 0.14;
    rootGroup.add(orbitRing);

    // Secondary fine architectural meridian ring in Royal Indigo / Periwinkle
    const fineRingMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x6b60cc : 0x3930b8,
      roughness: 0.3,
      metalness: 0.75,
    });
    allToggleMats.push(fineRingMat);

    const fineRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.72, 0.015, 16, 120),
      fineRingMat
    );
    fineRing.rotation.x = -Math.PI * 0.34;
    fineRing.rotation.y = Math.PI * 0.18;
    rootGroup.add(fineRing);

    // 3. Signature 4-Point Star (Star 1) at the top-right apex of the orbital ring
    const starMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0xffffff : 0x1b1919,
      emissive: isDark ? 0x6b60cc : 0x3930b8,
      emissiveIntensity: 0.18,
      roughness: 0.18,
      metalness: 0.65,
      clearcoat: 0.9,
    });
    allToggleMats.push(starMat);

    const starMesh = new THREE.Mesh(
      createFourPointStarGeometry(0.46, 0.12, 0.12),
      starMat
    );
    starMesh.position.set(1.82, 1.72, 0.55);
    rootGroup.add(starMesh);

    // 4. Four Clickable Orbiting Brand Pillar Artifacts in Official Figma Palette
    const interactables: THREE.Mesh[] = [];
    const artifactGeos = [
      new THREE.OctahedronGeometry(0.34, 0), // Identity Prism
      new THREE.BoxGeometry(0.4, 0.6, 0.14), // Digital Monolith
      new THREE.TorusGeometry(0.26, 0.075, 16, 48), // Creator Orbit
      new THREE.IcosahedronGeometry(0.3, 0), // Retention Core
    ];
    const artifactColors = [0x3930b8, 0xcc5f61, 0x6b60cc, isDark ? 0xffffff : 0x1b1919];
    const orbitAngles = [0.4, 1.95, 3.55, 5.1];

    const artifactMeshes = PILLAR_ARTIFACTS.map((art, idx) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: artifactColors[idx],
        roughness: 0.24,
        metalness: 0.48,
        clearcoat: 0.65,
      });
      allToggleMats.push(mat);

      const mesh = new THREE.Mesh(artifactGeos[idx], mat);
      const a = orbitAngles[idx];
      mesh.position.set(
        Math.cos(a) * 3.3,
        Math.sin(a * 1.3) * 0.95,
        Math.sin(a) * 3.3
      );
      mesh.userData = { artifact: art };
      rootGroup.add(mesh);
      interactables.push(mesh);
      return mesh;
    });

    // Subtle architectural floor reference grid
    const floorGrid = new THREE.GridHelper(
      18,
      18,
      isDark ? 0x2f2e34 : 0xd4d4d8,
      isDark ? 0x1e1d21 : 0xe4e4e7
    );
    floorGrid.position.y = -3.1;
    scene.add(floorGrid);

    // Raycaster & Pointer Orbit State
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-10, -10);
    let dragging = false;
    let moved = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      moved = false;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.hypot(dx, dy) > 2) moved = true;
        controlsRef.current.targetRotY += dx * 0.007;
        controlsRef.current.targetRotX = Math.max(
          -0.95,
          Math.min(0.95, controlsRef.current.targetRotX + dy * 0.006)
        );
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerUp = () => {
      if (dragging && !moved) {
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(interactables, false);
        if (hits.length > 0) {
          const hitArtifact = hits[0].object.userData.artifact as PillarArtifact;
          setSelected(hitArtifact);
        }
      }
      dragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      controlsRef.current.zoom = Math.max(
        4.6,
        Math.min(11.5, controlsRef.current.zoom + e.deltaY * 0.004)
      );
    };

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      allToggleMats.forEach((m) => {
        if ("wireframe" in m) {
          (m as THREE.MeshStandardMaterial).wireframe =
            controlsRef.current.wireframe;
        }
      });

      if (!dragging) {
        controlsRef.current.targetRotY += 0.0022;
      }

      rootGroup.rotation.y +=
        (controlsRef.current.targetRotY - rootGroup.rotation.y) * 0.07;
      rootGroup.rotation.x +=
        (controlsRef.current.targetRotX - rootGroup.rotation.x) * 0.07;

      // Living orbital motion on the Novaera Planet, Ring, and 4-point Star
      planet.rotation.y = t * 0.24;
      orbitRing.rotation.z = Math.PI * 0.14 + Math.sin(t * 0.45) * 0.06;
      fineRing.rotation.z = -t * 0.18;

      starMesh.rotation.y = t * 0.9;
      starMesh.position.y = 1.72 + Math.sin(t * 1.4) * 0.1;

      artifactMeshes.forEach((m, idx) => {
        m.rotation.x = t * (0.4 + idx * 0.12);
        m.rotation.y = t * (0.55 + idx * 0.1);
        m.position.y = Math.sin(t * 0.9 + idx * 1.5) * 0.95;
      });

      camera.position.z += (controlsRef.current.zoom - camera.position.z) * 0.08;

      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      if (hits.length > 0) {
        const art = hits[0].object.userData.artifact as PillarArtifact;
        dom.style.cursor = "pointer";
        setHoveredName(`${art.index} · ${art.title}`);
        hits[0].object.scale.lerp(new THREE.Vector3(1.24, 1.24, 1.24), 0.12);
      } else {
        dom.style.cursor = dragging ? "grabbing" : "grab";
        setHoveredName(null);
      }

      artifactMeshes.forEach((m) => {
        if (!hits.length || hits[0].object !== m) {
          m.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      planetTexture.dispose();
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div
      className="relative w-full h-[calc(100vh-72px)] overflow-hidden select-none"
      style={{ backgroundColor: "var(--nv-ground)" }}
    >
      <div ref={mountRef} className="w-full h-full" />

      {/* Entry Curtain */}
      {!entered && (
        <div
          className="absolute inset-0 z-30 flex items-center justify-center p-6"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--nv-paper) 88%, transparent)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div
            className="max-w-[540px] w-full p-8 sm:p-12 text-center"
            style={{
              backgroundColor: "var(--nv-paper)",
              border: "1px solid var(--nv-line)",
            }}
          >
            <div className="nv-eyebrow mb-4">Interactive WebGL · Three.js</div>
            <h1 className="nv-h2 m-0 mb-4" style={{ color: "var(--nv-ink)" }}>
              Novaera 3D World
            </h1>
            <p
              className="m-0 mb-8 text-[15px] leading-relaxed"
              style={{ color: "var(--nv-muted)" }}
            >
              Drag to orbit our sculpted Novaera orbital planet — textured with
              our signature tricolor wave bands, diagonal ring, and 4-point star
              — and click the four orbiting brand artifacts.
            </p>

            <button
              type="button"
              onClick={() => setEntered(true)}
              className="w-full h-[56px] text-[15px] font-medium border-0 cursor-pointer transition-colors bg-[var(--nv-accent)] text-white hover:bg-[var(--nv-ink)]"
            >
              Enter 3D World →
            </button>
          </div>
        </div>
      )}

      {/* Top-Left HUD Controls */}
      {entered && (
        <div className="absolute top-6 left-6 z-20 flex flex-wrap items-center gap-2">
          <div
            className="px-4 h-[40px] flex items-center text-[12px] font-mono uppercase tracking-[0.08em]"
            style={{
              backgroundColor: "var(--nv-paper)",
              border: "1px solid var(--nv-line)",
              color: "var(--nv-ink)",
            }}
          >
            Drag to orbit · Scroll to zoom · Click artifacts
          </div>

          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            className="px-4 h-[40px] text-[12px] font-mono uppercase tracking-[0.08em] cursor-pointer transition-colors"
            style={{
              backgroundColor: wireframe
                ? "var(--nv-accent)"
                : "var(--nv-paper)",
              color: wireframe ? "#FFFFFF" : "var(--nv-ink)",
              border: "1px solid var(--nv-line)",
            }}
          >
            {wireframe ? "Solid" : "Wireframe"}
          </button>

          <button
            type="button"
            onClick={() => {
              controlsRef.current.targetRotX = 0.16;
              controlsRef.current.targetRotY = -0.45;
              controlsRef.current.zoom = 7.4;
              setSelected(null);
            }}
            className="px-4 h-[40px] text-[12px] font-mono uppercase tracking-[0.08em] cursor-pointer"
            style={{
              backgroundColor: "var(--nv-paper)",
              color: "var(--nv-ink)",
              border: "1px solid var(--nv-line)",
            }}
          >
            Reset view
          </button>
        </div>
      )}

      {/* Hover Tooltip */}
      {entered && hoveredName && (
        <div
          className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 px-4 py-2 text-[12px] font-mono uppercase tracking-[0.08em] pointer-events-none"
          style={{
            backgroundColor: "var(--nv-ink)",
            color: "var(--nv-paper)",
          }}
        >
          Click to inspect: {hoveredName}
        </div>
      )}

      {/* Bottom 4-Pillar Selector Bar */}
      {entered && (
        <div
          className="absolute bottom-6 left-6 right-6 z-20 grid grid-cols-2 lg:grid-cols-4"
          style={{
            backgroundColor: "var(--nv-paper)",
            borderTop: "1px solid var(--nv-line)",
            borderLeft: "1px solid var(--nv-line)",
          }}
        >
          {PILLAR_ARTIFACTS.map((art) => {
            const isActive = selected?.id === art.id;
            return (
              <button
                key={art.id}
                type="button"
                onClick={() => setSelected(isActive ? null : art)}
                className="flex items-center justify-between px-4 py-3.5 text-left cursor-pointer transition-colors hover:bg-[var(--nv-surface)]"
                style={{
                  backgroundColor: isActive
                    ? "var(--nv-surface)"
                    : "var(--nv-paper)",
                  borderRight: "1px solid var(--nv-line)",
                  borderBottom: "1px solid var(--nv-line)",
                }}
              >
                <div>
                  <div
                    className="text-[11px] font-mono uppercase tracking-[0.08em]"
                    style={{
                      color: isActive ? "var(--nv-accent)" : "var(--nv-muted)",
                    }}
                  >
                    {art.index} · {art.discipline}
                  </div>
                  <div
                    className="nv-display text-[17px] mt-0.5"
                    style={{ color: "var(--nv-ink)" }}
                  >
                    {art.title}
                  </div>
                </div>
                <span style={{ color: "var(--nv-muted)" }}>→</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Right Editorial Inspector Panel */}
      {entered && selected && (
        <aside
          className="absolute top-6 right-6 z-20 w-[calc(100%-3rem)] max-w-[360px] p-7"
          style={{
            backgroundColor: "var(--nv-paper)",
            border: "1px solid var(--nv-line)",
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <span
              className="text-[11px] font-mono uppercase tracking-[0.08em]"
              style={{ color: "var(--nv-accent)" }}
            >
              Artifact {selected.index} · {selected.discipline}
            </span>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close panel"
              className="bg-transparent border-0 cursor-pointer text-[16px]"
              style={{ color: "var(--nv-muted)" }}
            >
              ×
            </button>
          </div>

          <h2
            className="nv-display text-[28px] leading-tight m-0 mb-3"
            style={{ color: "var(--nv-ink)" }}
          >
            {selected.title}
          </h2>

          <p
            className="text-[14px] leading-relaxed m-0 mb-5"
            style={{ color: "var(--nv-muted)" }}
          >
            {selected.summary}
          </p>

          <div
            className="py-3 mb-6 text-[12px] font-mono"
            style={{
              borderTop: "1px solid var(--nv-line)",
              borderBottom: "1px solid var(--nv-line)",
              color: "var(--nv-ink)",
            }}
          >
            Benchmark: {selected.metric}
          </div>

          <Link
            href={selected.href}
            className="flex items-center justify-between px-5 h-[48px] text-[14px] font-medium no-underline transition-colors bg-[var(--nv-ink)] text-[var(--nv-paper)] hover:bg-[var(--nv-accent)] hover:text-white"
          >
            <span>{selected.ctaLabel}</span>
            <span>→</span>
          </Link>
        </aside>
      )}
    </div>
  );
};
