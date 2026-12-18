"use client";

import { useEffect, useRef } from "react";
import type * as ThreeTypes from "three";

/**
 * Decorative Rubik's cube for the hero (three.js r185, WebGPURenderer with
 * WebGL2 fallback). Performs real quarter-turn layer moves — cubies and
 * stickers rotate together and always snap back to face alignment — plus
 * occasional whole-cube quarter turns so all six faces get shown.
 * Idle: gentle float + slow cube reorientation. Hover: random layer twists.
 * Scroll: the whole cube tilts away with the hero.
 * Disabled under prefers-reduced-motion; pauses offscreen.
 */
export function RubikCube() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;
    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    (async () => {
      const THREE = await import("three");
      const { WebGPURenderer } = await import("three/webgpu");
      if (disposed) return;

      const renderer = new WebGPURenderer({ antialias: true, alpha: true });
      await renderer.init();
      if (disposed) {
        renderer.dispose();
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(host.clientWidth, host.clientHeight);
      renderer.domElement.style.display = "block";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        40,
        host.clientWidth / host.clientHeight,
        0.1,
        100,
      );
      camera.position.set(0, 0, 9);

      scene.add(new THREE.AmbientLight(0xffffff, 0.9));
      const key = new THREE.DirectionalLight(0xffffff, 1.5);
      key.position.set(4, 6, 8);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xfff1e6, 0.5);
      rim.position.set(-6, -2, -4);
      scene.add(rim);

      // Classic sticker colors: +x red, -x orange, +y white, -y yellow,
      // +z green, -z blue (BoxGeometry material order)
      const FACE_COLORS = [0xb71234, 0xff5800, 0xf5f5f5, 0xffd500, 0x009b48, 0x0046ad];
      const PITCH = 0.96; // distance between cubie centers
      const BODY = 0.945; // cubie size — nearly flush, minimal gap
      const STICKER = 0.78;
      const HALF = BODY / 2;
      const CUBIES: { g: ThreeTypes.Group; c: [number, number, number] }[] = [];

      const pivot = new THREE.Group(); // scroll-driven tilt
      const cube = new THREE.Group(); // float + whole-cube turns + layer moves
      pivot.add(cube);
      cube.position.set(2.3, 0.2, 0);
      cube.scale.setScalar(0.55);
      scene.add(pivot);

      const bodyGeo = new THREE.BoxGeometry(BODY, BODY, BODY);
      const stickerGeo = new THREE.PlaneGeometry(STICKER, STICKER);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: 0x1b1d22,
        roughness: 0.45,
        metalness: 0.15,
      });
      const stickerMats = FACE_COLORS.map(
        (c) => new THREE.MeshBasicMaterial({ color: c }),
      );
      const normals = [
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(-1, 0, 0),
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(0, -1, 0),
        new THREE.Vector3(0, 0, 1),
        new THREE.Vector3(0, 0, -1),
      ];
      const zAxis = new THREE.Vector3(0, 0, 1);

      for (let ix = -1; ix <= 1; ix++) {
        for (let iy = -1; iy <= 1; iy++) {
          for (let iz = -1; iz <= 1; iz++) {
            const g = new THREE.Group();
            g.position.set(ix * PITCH, iy * PITCH, iz * PITCH);
            const body = new THREE.Mesh(bodyGeo, bodyMat);
            g.add(body);

            normals.forEach((n, face) => {
              const coord = n.x !== 0 ? ix : n.y !== 0 ? iy : iz;
              if (coord !== Math.sign(n.x + n.y + n.z)) return;
              const sticker = new THREE.Mesh(stickerGeo, stickerMats[face]);
              sticker.position.copy(n).multiplyScalar(HALF + 0.006);
              sticker.quaternion.setFromUnitVectors(zAxis, n);
              g.add(sticker);
            });

            cube.add(g);
            CUBIES.push({ g, c: [ix, iy, iz] });
          }
        }
      }

      // --- Animation: scramble → solve cycles --------------------------------
      // Every forward move is recorded; its inverse (same axis/layer, opposite
      // dir) is queued afterwards so the cube always returns to solved faces.
      type Axis = "x" | "y" | "z";
      const AXES: Axis[] = ["x", "y", "z"];
      type Move = { axis: Axis; layer: -1 | 0 | 1; dir: 1 | -1 };
      type Queued = Move & { record: boolean };
      type Anim =
        | {
            kind: "layer";
            pivot: ThreeTypes.Group;
            cubies: typeof CUBIES;
            axis: Axis;
            dir: 1 | -1;
            start: number;
            dur: number;
          }
        | {
            kind: "cube";
            axis: Axis;
            from: number;
            dir: 1 | -1;
            start: number;
            dur: number;
          };
      let anim: Anim | null = null;
      let nextCubeTurnAt = 0;
      let nextScrambleAt = 0;
      const history: Move[] = [];
      const pending: Queued[] = [];
      const ease = (k: number) => k * k * (3 - 2 * k); // smoothstep
      const rand = <T,>(arr: readonly T[]) => arr[Math.floor(Math.random() * arr.length)];
      const demoUntil = performance.now() + 12000; // auto demo on load

      function randomMove(): Move {
        return {
          axis: rand(AXES),
          layer: rand([-1, 0, 1] as const),
          dir: (Math.random() < 0.5 ? 1 : -1) as 1 | -1,
        };
      }

      function queueSolve() {
        // Inverse moves in LIFO order; record=false so they don't re-enter history
        for (let i = history.length - 1; i >= 0; i--) {
          const m = history[i];
          pending.push({ axis: m.axis, layer: m.layer, dir: (-m.dir) as 1 | -1, record: false });
        }
        history.length = 0;
        // Hold the solved state briefly so the uniform faces are visible
        nextScrambleAt = performance.now() + 1600;
      }

      function startLayerMove(move: Move, record: boolean) {
        const { axis, layer, dir } = move;
        const layerPivot = new THREE.Group();
        // Pivot must sit at the layer's own center, not the cube's center —
        // otherwise cubies orbit through the middle of the cube.
        layerPivot.position[axis] = layer * PITCH;
        cube.add(layerPivot);
        const idx = axis === "x" ? 0 : axis === "y" ? 1 : 2;
        const members = CUBIES.filter((cb) => cb.c[idx] === layer);
        members.forEach((cb) => layerPivot.attach(cb.g));
        anim = {
          kind: "layer",
          pivot: layerPivot,
          cubies: members,
          axis,
          dir,
          start: performance.now(),
          dur: 200,
        };
        if (record) history.push(move);
      }

      function finishLayerMove(a: Extract<Anim, { kind: "layer" }>) {
        a.cubies.forEach((cb) => {
          cube.attach(cb.g);
          // Recompute ALL logical coords — a quarter turn swaps the two
          // non-axis coordinates, so tracking only the axis coord is wrong.
          const p = cb.g.position;
          cb.c[0] = Math.round(p.x / PITCH);
          cb.c[1] = Math.round(p.y / PITCH);
          cb.c[2] = Math.round(p.z / PITCH);
        });
        cube.remove(a.pivot);
      }

      function startCubeTurn() {
        const axis = rand(AXES);
        const dir = (Math.random() < 0.5 ? 1 : -1) as 1 | -1;
        anim = {
          kind: "cube",
          axis,
          from: cube.rotation[axis],
          dir,
          start: performance.now(),
          dur: 480,
        };
        nextCubeTurnAt = performance.now() + 2300;
      }

      const clock = new THREE.Clock();
      let raf = 0;
      let visible = true;
      let rect = host.getBoundingClientRect();

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(host);

      let baseX = 2.3;
      let baseY = 0.2;
      let cubeScale = 0.55;

      const ro = new ResizeObserver(() => {
        rect = host.getBoundingClientRect();
        const w = host.clientWidth;
        const h = host.clientHeight;
        const narrow = w / h <= 0.9;
        // Desktop: right side near the portrait. Mobile: centered low,
        // behind the headline — canvas is z-0 so text stays readable.
        cube.visible = true;
        baseX = narrow ? 0 : 2.3;
        baseY = narrow ? -2.1 : 0.2;
        cubeScale = narrow ? 0.42 : 0.55;
        cube.position.x = baseX;
        cube.scale.setScalar(cubeScale);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      ro.observe(host);

      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;
        const now = performance.now();

        const hovering =
          mouse.x >= rect.left &&
          mouse.x <= rect.right &&
          mouse.y >= rect.top &&
          mouse.y <= rect.bottom;

        const active = hovering || now < demoUntil;

        if (!anim) {
          if (pending.length > 0) {
            const q = pending.shift()!;
            startLayerMove(q, q.record);
          } else if (history.length >= 20 || (!active && history.length > 0)) {
            // Scrambled enough (or user left mid-scramble): solve it
            queueSolve();
          } else if (active && now > nextScrambleAt) {
            // Scramble: one random forward move, paced for visibility
            pending.push({ ...randomMove(), record: true });
            nextScrambleAt = now + 200;
          } else if (!active && history.length === 0 && now > nextCubeTurnAt) {
            // Idle + solved: gentle whole-cube reorientation
            startCubeTurn();
          }
        } else {
          const k = Math.min((now - anim.start) / anim.dur, 1);
          const e = ease(k);
          if (anim.kind === "layer") {
            anim.pivot.rotation[anim.axis] = e * (Math.PI / 2) * anim.dir;
            if (k >= 1) {
              finishLayerMove(anim);
              anim = null;
            }
          } else {
            cube.rotation[anim.axis] = anim.from + e * (Math.PI / 2) * anim.dir;
            if (k >= 1) anim = null;
          }
        }

        // Gentle idle float
        cube.position.y = baseY + Math.sin(t * 0.8) * 0.06;

        // Scroll: cube tilts away as hero leaves viewport
        const progress = Math.min(window.scrollY / window.innerHeight, 1);
        pivot.rotation.x = -progress * 1.1;
        pivot.rotation.z = progress * 0.4;
        pivot.position.y = -progress * 1.2;

        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        const disposedMats = new Set<ThreeTypes.Material>();
        const disposedGeos = new Set<ThreeTypes.BufferGeometry>();
        scene.traverse((obj) => {
          const mesh = obj as ThreeTypes.Mesh;
          if (mesh.geometry && !disposedGeos.has(mesh.geometry)) {
            disposedGeos.add(mesh.geometry);
            mesh.geometry.dispose();
          }
          const mats = Array.isArray(mesh.material)
            ? mesh.material
            : mesh.material
              ? [mesh.material]
              : [];
          mats.forEach((m: ThreeTypes.Material) => {
            if (!disposedMats.has(m)) {
              disposedMats.add(m);
              m.dispose();
            }
          });
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
