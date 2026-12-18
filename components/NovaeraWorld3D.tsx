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
 * Helper to create a sculpted teardrop ray matching Novaera's signature 6-ray starburst mark.
 */
function createStarburstRayGeometry(length: number, width: number, depth: number) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(-width * 0.45, length * 0.78);
  shape.absarc(0, length * 0.78, width * 0.45, Math.PI, 0, true);
  shape.lineTo(0, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 4,
    curveSegments: 20,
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
    targetRotY: 0.45,
    targetRotX: 0.18,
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
    scene.background = new THREE.Color(isDark ? 0x050608 : 0xf2f2f4);

    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0.4, controlsRef.current.zoom);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio Lighting Rig
    const ambient = new THREE.AmbientLight(0xffffff, isDark ? 0.65 : 1.05);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff5f0, 2.2);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf26a55, 1.8);
    rimLight.position.set(-7, -4, -5);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffffff, 1.2, 24);
    fillLight.position.set(0, -5, 5);
    scene.add(fillLight);

    // Master sculptural group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Materials
    const coralMat = new THREE.MeshPhysicalMaterial({
      color: 0xf26a55,
      roughness: 0.22,
      metalness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0xe5e7eb : 0x141518,
      roughness: 0.28,
      metalness: 0.72,
    });

    const ringMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x52525b : 0x9ca3af,
      roughness: 0.35,
      metalness: 0.85,
    });

    const allToggleMats: THREE.Material[] = [coralMat, obsidianMat, ringMat];

    // 1. Centerpiece: Sculptural 3D Novaera 6-Ray Starburst Mark
    const starburstGroup = new THREE.Group();
    rootGroup.add(starburstGroup);

    // 2 signature diagonal Coral rays (top-left & bottom-right, larger)
    const diagGeo = createStarburstRayGeometry(2.15, 0.54, 0.34);
    const diagAngles = [Math.PI * 0.26, Math.PI * 1.26];
    diagAngles.forEach((angle) => {
      const mesh = new THREE.Mesh(diagGeo, coralMat);
      mesh.rotation.z = angle;
      starburstGroup.add(mesh);
    });

    // 4 orthogonal Obsidian/Brushed rays (top, bottom, left, right)
    const orthoGeo = createStarburstRayGeometry(1.52, 0.34, 0.28);
    const orthoAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    orthoAngles.forEach((angle) => {
      const mesh = new THREE.Mesh(orthoGeo, obsidianMat);
      mesh.rotation.z = angle;
      starburstGroup.add(mesh);
    });

    // Precision central axle core
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.56, 32),
      obsidianMat
    );
    hub.rotation.x = Math.PI / 2;
    starburstGroup.add(hub);

    // 2. Architectural Gyroscopic Orbit Rings
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.85, 0.018, 16, 120),
      ringMat
    );
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = Math.PI * 0.14;
    rootGroup.add(outerRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.012, 16, 100),
      coralMat
    );
    innerRing.rotation.x = -Math.PI * 0.32;
    innerRing.rotation.z = Math.PI * 0.2;
    rootGroup.add(innerRing);

    // 3. Four Clickable Orbiting Novaera Pillar Artifacts
    const interactables: THREE.Mesh[] = [];
    const artifactGeos = [
      new THREE.OctahedronGeometry(0.36, 0), // Identity Prism
      new THREE.BoxGeometry(0.42, 0.64, 0.14), // Digital Monolith
      new THREE.TorusGeometry(0.28, 0.08, 16, 48), // Creator Orbit
      new THREE.IcosahedronGeometry(0.32, 0), // Retention Core
    ];

    const orbitAngles = [0.35, 1.9, 3.5, 5.05];
    const orbitRadii = [3.15, 3.15, 3.15, 3.15];

    const artifactMeshes = PILLAR_ARTIFACTS.map((art, idx) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: idx % 2 === 0 ? 0xf26a55 : isDark ? 0xffffff : 0x18181b,
        roughness: 0.25,
        metalness: 0.55,
        clearcoat: 0.6,
      });
      allToggleMats.push(mat);

      const mesh = new THREE.Mesh(artifactGeos[idx], mat);
      const a = orbitAngles[idx];
      mesh.position.set(
        Math.cos(a) * orbitRadii[idx],
        Math.sin(a * 1.4) * 1.05,
        Math.sin(a) * orbitRadii[idx]
      );
      mesh.userData = { artifact: art, baseAngle: a };
      rootGroup.add(mesh);
      interactables.push(mesh);
      return mesh;
    });

    // Subtle architectural floor reference grid (minimal hairline)
    const floorGrid = new THREE.GridHelper(
      18,
      18,
      isDark ? 0x2a2b30 : 0xd4d4d8,
      isDark ? 0x18191d : 0xe4e4e7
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

      // Sync wireframe toggle
      allToggleMats.forEach((m) => {
        if ("wireframe" in m) {
          (m as THREE.MeshStandardMaterial).wireframe =
            controlsRef.current.wireframe;
        }
      });

      // Gentle auto-orbit + inertial damping
      if (!dragging) {
        controlsRef.current.targetRotY += 0.0022;
      }

      rootGroup.rotation.y +=
        (controlsRef.current.targetRotY - rootGroup.rotation.y) * 0.07;
      rootGroup.rotation.x +=
        (controlsRef.current.targetRotX - rootGroup.rotation.x) * 0.07;

      // Subtle living motion on the Novaera Starburst & gyroscopic rings
      starburstGroup.rotation.z = Math.sin(t * 0.55) * 0.12;
      outerRing.rotation.z = t * 0.16;
      innerRing.rotation.y = -t * 0.24;

      artifactMeshes.forEach((m, idx) => {
        m.rotation.x = t * (0.4 + idx * 0.12);
        m.rotation.y = t * (0.55 + idx * 0.1);
        m.position.y = Math.sin(t * 0.9 + idx * 1.5) * 0.95;
      });

      // Smooth zoom
      camera.position.z += (controlsRef.current.zoom - camera.position.z) * 0.08;

      // Hover hit-test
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
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div
      className="relative w-full h-[calc(100vh-72px)] overflow-hidden select-none"
      style={{ backgroundColor: "var(--nv-ground)" }}
    >
      {/* Live WebGL Canvas Mount */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Entry Curtain (matches thebranx.com /xmas-2026 entry curtain UX) */}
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
            <h1
              className="nv-h2 m-0 mb-4"
              style={{ color: "var(--nv-ink)" }}
            >
              Novaera 3D Studio
            </h1>
            <p
              className="m-0 mb-8 text-[15px] leading-relaxed"
              style={{ color: "var(--nv-muted)" }}
            >
              Drag to orbit our sculpted 6-ray starburst monolith and click the
              four orbiting brand artifacts to explore how identity, web,
              creators, and growth interlock.
            </p>

            <button
              type="button"
              onClick={() => setEntered(true)}
              className="w-full h-[56px] text-[15px] font-medium border-0 cursor-pointer transition-colors bg-[var(--nv-accent)] text-white hover:bg-[var(--nv-ink)]"
            >
              Enter 3D Studio →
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
              controlsRef.current.targetRotX = 0.18;
              controlsRef.current.targetRotY = 0.45;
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

      {/* Bottom 4-Pillar Quick Selector Bar */}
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

      {/* Right Slide-Over Editorial Inspector Panel */}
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
