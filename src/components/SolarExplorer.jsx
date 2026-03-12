import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RotateCcw, ZoomIn, ZoomOut, Sun } from "lucide-react";

const TABS = [
  {
    id: "house",
    label: "Residential",
    icon: "🏠",
    power: "8 kWp",
    savings: "₹3,800/mo",
    panels: 20,
    roofColor: 0xe07040,
    wallColor: 0xf5e8d5,
    desc: "Rooftop solar for homes",
  },
  {
    id: "farm",
    label: "Agricultural",
    icon: "🌾",
    power: "50 kWp",
    savings: "₹18,000/mo",
    panels: 60,
    roofColor: 0x8b7355,
    wallColor: 0xd4c5a0,
    desc: "Ground-mount farm solar",
  },
  {
    id: "commercial",
    label: "Commercial",
    icon: "🏢",
    power: "500 kWp",
    savings: "₹1.8L/mo",
    panels: 200,
    roofColor: 0x607080,
    wallColor: 0xc8d0d8,
    desc: "Large industrial plants",
  },
];

// ─── Scene Builders ────────────────────────────────────────────────────────────

function buildSolarPanel(w = 1.6, h = 1.0) {
  const group = new THREE.Group();
  // Frame
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(w, 0.04, h),
    new THREE.MeshStandardMaterial({
      color: 0x333333,
      metalness: 0.8,
      roughness: 0.3,
    }),
  );
  group.add(frame);
  // Panel cells
  const cellMat = new THREE.MeshStandardMaterial({
    color: 0x1a3a6a,
    metalness: 0.3,
    roughness: 0.1,
    emissive: 0x0a1f40,
    emissiveIntensity: 0.2,
  });
  const cellGeo = new THREE.BoxGeometry(w - 0.08, 0.06, h - 0.08);
  const cells = new THREE.Mesh(cellGeo, cellMat);
  cells.position.y = 0.01;
  group.add(cells);
  // Grid lines
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x4a90d9,
    transparent: true,
    opacity: 0.4,
  });
  for (let i = -3; i <= 3; i++) {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(i * (w / 8), 0.04, -(h / 2)),
      new THREE.Vector3(i * (w / 8), 0.04, h / 2),
    ]);
    group.add(new THREE.Line(geo, lineMat));
  }
  for (let i = -2; i <= 2; i++) {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-(w / 2), 0.04, i * (h / 4)),
      new THREE.Vector3(w / 2, 0.04, i * (h / 4)),
    ]);
    group.add(new THREE.Line(geo, lineMat));
  }
  return group;
}

function buildHouseScene() {
  const root = new THREE.Group();

  // Ground
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(9, 64),
    new THREE.MeshStandardMaterial({ color: 0xd4e8c2, roughness: 0.9 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  root.add(ground);

  // Ground grid
  const gridHelper = new THREE.GridHelper(16, 16, 0x9dc899, 0xb8ddb4);
  gridHelper.position.y = 0;
  root.add(gridHelper);

  // House walls
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0xf5e8d5,
    roughness: 0.7,
    metalness: 0.0,
  });
  const walls = new THREE.Mesh(new THREE.BoxGeometry(5, 2.5, 4), wallMat);
  walls.position.y = 1.25;
  root.add(walls);

  // Windows
  const winMat = new THREE.MeshStandardMaterial({
    color: 0x87ceeb,
    transparent: true,
    opacity: 0.7,
    roughness: 0.0,
    metalness: 0.1,
  });
  const winGeo = new THREE.BoxGeometry(0.9, 0.9, 0.05);
  [
    [-1.2, 1.5, 2.02],
    [1.2, 1.5, 2.02],
    [-1.2, 1.5, -2.02],
    [1.2, 1.5, -2.02],
  ].forEach(([x, y, z]) => {
    const w = new THREE.Mesh(winGeo, winMat);
    w.position.set(x, y, z);
    root.add(w);
  });

  // Door
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 1.5, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x8b5e3c, roughness: 0.8 }),
  );
  door.position.set(0, 0.75, 2.02);
  root.add(door);

  // Roof
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0xe07040,
    roughness: 0.6,
  });
  const roofGeo = new THREE.ConeGeometry(3.8, 1.8, 4);
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 3.4;
  root.add(roof);

  // Solar panels on roof (south face)
  const panelGroup = new THREE.Group();
  const cols = 3,
    rows = 2;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const p = buildSolarPanel(1.4, 0.9);
      p.position.set(-2.2 + c * 1.6, 3.1 + r * 0.5, 0.9 - r * 0.9);
      p.rotation.x = -Math.PI / 6;
      panelGroup.add(p);
    }
  }
  root.add(panelGroup);

  // Trees
  const treeMat = new THREE.MeshStandardMaterial({
    color: 0x3d8f4a,
    roughness: 0.8,
  });
  const trunkMat = new THREE.MeshStandardMaterial({
    color: 0x7a5230,
    roughness: 1.0,
  });
  [
    [-5.5, 0, -3],
    [5.5, 0, -2],
    [-5, 0, 3],
  ].forEach(([x, y, z]) => {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.18, 1.0),
      trunkMat,
    );
    trunk.position.set(x, 0.5, z);
    root.add(trunk);
    const leaves = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.6, 7), treeMat);
    leaves.position.set(x, 1.8, z);
    root.add(leaves);
  });

  // Sun indicator
  const sunGeo = new THREE.SphereGeometry(0.4, 16, 16);
  const sunMat = new THREE.MeshBasicMaterial({ color: 0xffcc00 });
  const sun = new THREE.Mesh(sunGeo, sunMat);
  sun.position.set(5, 7, -3);
  root.add(sun);

  return { root, panelGroup };
}

function buildFarmScene() {
  const root = new THREE.Group();

  // Ground - field
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(22, 22),
    new THREE.MeshStandardMaterial({ color: 0xc8b88a, roughness: 0.95 }),
  );
  ground.rotation.x = -Math.PI / 2;
  root.add(ground);

  // Field rows texture (crops)
  for (let i = -4; i <= 4; i++) {
    const row = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.2, 18),
      new THREE.MeshStandardMaterial({ color: 0x5a8f3c, roughness: 0.9 }),
    );
    row.position.set(i * 1.8, 0.1, 0);
    root.add(row);
  }

  // Ground-mount solar racks (rows of panels on steel frames)
  const panelGroup = new THREE.Group();
  const rackMat = new THREE.MeshStandardMaterial({
    color: 0x888888,
    metalness: 0.9,
    roughness: 0.3,
  });
  const rows = 3,
    cols = 5;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Pole
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 1.6),
        rackMat,
      );
      pole.position.set(-5 + c * 2.4, 0.8, -4 + r * 3.5);
      panelGroup.add(pole);

      // Panel on rack
      const p = buildSolarPanel(2.0, 1.2);
      p.position.set(-5 + c * 2.4, 1.8, -4 + r * 3.5);
      p.rotation.x = -Math.PI / 5;
      panelGroup.add(p);
    }
  }
  root.add(panelGroup);

  // Water pump / tank
  const tank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.6, 1.2),
    new THREE.MeshStandardMaterial({
      color: 0x4a7ab5,
      metalness: 0.5,
      roughness: 0.4,
    }),
  );
  tank.position.set(7, 0.6, 0);
  root.add(tank);

  // Farmhouse
  const fh = new THREE.Mesh(
    new THREE.BoxGeometry(3, 2, 3),
    new THREE.MeshStandardMaterial({ color: 0xd4c5a0, roughness: 0.7 }),
  );
  fh.position.set(-7.5, 1, 5);
  root.add(fh);
  const fhRoof = new THREE.Mesh(
    new THREE.ConeGeometry(2.5, 1.4, 4),
    new THREE.MeshStandardMaterial({ color: 0x8b5e2c, roughness: 0.7 }),
  );
  fhRoof.rotation.y = Math.PI / 4;
  fhRoof.position.set(-7.5, 2.7, 5);
  root.add(fhRoof);

  // Sun
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffcc00 }),
  );
  sun.position.set(6, 9, -5);
  root.add(sun);

  return { root, panelGroup };
}

function buildCommercialScene() {
  const root = new THREE.Group();

  // Ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(28, 28),
    new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.8 }),
  );
  ground.rotation.x = -Math.PI / 2;
  root.add(ground);

  // Road lines
  for (let i = -2; i <= 2; i++) {
    const line = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.01, 28),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }),
    );
    line.position.set(i * 4, 0.01, 0);
    root.add(line);
  }

  // Main factory building
  const factory = new THREE.Mesh(
    new THREE.BoxGeometry(10, 4, 7),
    new THREE.MeshStandardMaterial({
      color: 0xc0c8d0,
      roughness: 0.5,
      metalness: 0.2,
    }),
  );
  factory.position.set(0, 2, -2);
  root.add(factory);

  // Rooftop panels on factory (massive array)
  const panelGroup = new THREE.Group();
  const rows = 5,
    cols = 8;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const p = buildSolarPanel(1.1, 0.75);
      p.position.set(-4 + c * 1.15, 4.08, -4.5 + r * 1.0);
      p.rotation.x = -Math.PI / 20;
      panelGroup.add(p);
    }
  }
  root.add(panelGroup);

  // Smaller building
  const b2 = new THREE.Mesh(
    new THREE.BoxGeometry(5, 3, 4),
    new THREE.MeshStandardMaterial({ color: 0xb8c0c8, roughness: 0.5 }),
  );
  b2.position.set(8.5, 1.5, 1);
  root.add(b2);

  // Chimney / tower
  const tower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.4, 5),
    new THREE.MeshStandardMaterial({
      color: 0x999999,
      metalness: 0.6,
      roughness: 0.4,
    }),
  );
  tower.position.set(-5, 6.5, -4);
  root.add(tower);

  // Windows strip on factory
  const winMat = new THREE.MeshStandardMaterial({
    color: 0x87ceeb,
    transparent: true,
    opacity: 0.6,
  });
  for (let i = -3; i <= 3; i++) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.05), winMat);
    win.position.set(i * 1.4, 2.5, 3.53);
    root.add(win);
  }

  // Power substation box
  const sub = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.5, 1.5),
    new THREE.MeshStandardMaterial({ color: 0xf0c040, roughness: 0.6 }),
  );
  sub.position.set(-7, 0.75, 3);
  root.add(sub);

  // Sun
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffcc00 }),
  );
  sun.position.set(7, 11, -6);
  root.add(sun);

  return { root, panelGroup };
}

const BUILDERS = [buildHouseScene, buildFarmScene, buildCommercialScene];

// ─── Component ────────────────────────────────────────────────────────────────
export default function SolarExplorer() {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const activeTabRef = useRef(0);
  const panelGroupRef = useRef(null);

  const initScene = () => {
    const el = mountRef.current;
    if (!el) return;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    el.appendChild(renderer.domElement);

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f7f4);
    scene.fog = new THREE.Fog(0xf0f7f4, 25, 50);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      el.clientWidth / el.clientHeight,
      0.1,
      100,
    );
    camera.position.set(10, 8, 14);

    // Lights
    const ambient = new THREE.AmbientLight(0xffeedd, 0.7);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xfff5e0, 2.5);
    sun.position.set(8, 14, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 50;
    sun.shadow.camera.left = -15;
    sun.shadow.camera.right = 15;
    sun.shadow.camera.top = 15;
    sun.shadow.camera.bottom = -15;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xc8e8ff, 0.6);
    fill.position.set(-6, 4, -4);
    scene.add(fill);

    // Hemisphere
    const hemi = new THREE.HemisphereLight(0x87ceeb, 0x8dbe72, 0.5);
    scene.add(hemi);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 5;
    controls.maxDistance = 28;
    controls.maxPolarAngle = Math.PI / 2.1;
    controls.target.set(0, 1.5, 0);
    controls.update();

    // Build initial scene
    const buildAndSwap = (idx) => {
      // Remove old model
      const old = scene.getObjectByName("__model__");
      if (old) scene.remove(old);

      const { root, panelGroup } = BUILDERS[idx]();
      root.name = "__model__";
      scene.add(root);
      panelGroupRef.current = panelGroup;

      // Animate in
      root.scale.setScalar(0.01);
      const target = 1;
      const grow = () => {
        if (root.scale.x < target) {
          root.scale.setScalar(Math.min(root.scale.x + 0.06, target));
          requestAnimationFrame(grow);
        }
      };
      grow();
    };

    buildAndSwap(0);

    // Animation loop
    let frameId;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      controls.update();

      // Animate panel glow
      if (panelGroupRef.current) {
        panelGroupRef.current.traverse((child) => {
          if (child.isMesh && child.material?.emissive) {
            child.material.emissiveIntensity = 0.15 + Math.sin(t * 1.5) * 0.08;
          }
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const onResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);

    sceneRef.current = {
      renderer,
      scene,
      camera,
      controls,
      buildAndSwap,
      frameId,
      onResize,
    };
  };

  useEffect(() => {
    initScene();
    return () => {
      const s = sceneRef.current;
      if (!s) return;
      cancelAnimationFrame(s.frameId);
      window.removeEventListener("resize", s.onResize);
      s.renderer.dispose();
      if (
        mountRef.current &&
        s.renderer.domElement.parentNode === mountRef.current
      ) {
        mountRef.current.removeChild(s.renderer.domElement);
      }
    };
  }, []);

  const switchTab = (idx) => {
    setActiveTab(idx);
    activeTabRef.current = idx;
    sceneRef.current?.buildAndSwap(idx);
  };

  const resetCamera = () => {
    const { camera, controls } = sceneRef.current || {};
    if (!camera) return;
    camera.position.set(10, 8, 14);
    controls.target.set(0, 1.5, 0);
    controls.update();
  };

  const zoom = (dir) => {
    const { camera } = sceneRef.current || {};
    if (!camera) return;
    const factor = dir === "in" ? 0.8 : 1.25;
    camera.position.multiplyScalar(factor);
  };

  const tab = TABS[activeTab];

  return (
    <section id="explorer" className="bg-[#f4f8f5] py-24">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-solar font-bold text-xs uppercase tracking-widest mb-4">
            <span className="w-6 h-[2px] bg-solar" /> Interactive 3D Explorer{" "}
            <span className="w-6 h-[2px] bg-solar" />
          </div>
          <h2 className="font-syne font-extrabold text-4xl md:text-5xl tracking-[-2px] text-dark mb-4">
            See Solar <span className="text-green">in Every Space</span>
          </h2>
          <p className="text-[#666] max-w-md mx-auto leading-relaxed">
            Rotate, zoom and explore our solar installations in full 3D. Switch
            between residential, farm and commercial setups.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              onClick={() => switchTab(i)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold border-2 transition-all duration-250 cursor-pointer
                ${
                  activeTab === i
                    ? "bg-green text-white border-green shadow-[0_6px_20px_rgba(45,122,79,0.3)]"
                    : "bg-white text-gray-500 border-transparent shadow-sm hover:border-green/30 hover:text-green"
                }`}
            >
              <span className="text-lg">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* 3D Canvas */}
        <div className="relative rounded-3xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.12)] bg-gradient-to-br from-[#e8f5ee] via-[#f8f7f4] to-[#fff3e8]">
          {/* Canvas mount */}
          <div
            ref={mountRef}
            className="canvas-cursor w-full h-[520px] md:h-[600px]"
          />

          {/* Top-left label */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-2xl px-4 py-3 shadow-md">
            <p className="font-syne font-bold text-base text-dark">
              {tab.icon} {tab.label} Solar
            </p>
            <p className="text-xs text-gray-400 mt-0.5">{tab.desc}</p>
          </div>

          {/* Top-right: power badge */}
          <div className="absolute top-4 right-4 bg-green text-white rounded-2xl px-4 py-3 shadow-md text-center">
            <p className="font-syne font-extrabold text-xl leading-none">
              {tab.power}
            </p>
            <p className="text-[11px] opacity-80 mt-1">System Capacity</p>
          </div>

          {/* Bottom-left hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-xs text-gray-500 flex items-center gap-2 shadow pointer-events-none">
            <span>🖱️</span> Drag to rotate · Scroll to zoom · Right-click to pan
          </div>

          {/* Bottom-right: savings card */}
          <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur rounded-2xl px-4 py-3 shadow-md min-w-[140px]">
            <p className="text-[11px] text-gray-400 mb-1">
              Est. Monthly Savings
            </p>
            <div className="flex items-end gap-1">
              <p className="font-syne font-extrabold text-xl text-green">
                {tab.savings}
              </p>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-green to-solar animate-pulse"
                style={{ width: "70%" }}
              />
            </div>
            <p className="text-[10px] text-gray-400 mt-1">
              {tab.panels} panels installed
            </p>
          </div>

          {/* Zoom / Reset controls */}
          <div className="absolute bottom-16 right-4 flex flex-col gap-2">
            {[
              {
                icon: <ZoomIn size={16} />,
                action: () => zoom("in"),
                title: "Zoom In",
              },
              {
                icon: <ZoomOut size={16} />,
                action: () => zoom("out"),
                title: "Zoom Out",
              },
              {
                icon: <RotateCcw size={16} />,
                action: resetCamera,
                title: "Reset View",
              },
            ].map((btn, i) => (
              <button
                key={i}
                onClick={btn.action}
                title={btn.title}
                className="w-9 h-9 rounded-full bg-white/90 backdrop-blur shadow flex items-center justify-center text-gray-600 hover:bg-green hover:text-white transition-all"
              >
                {btn.icon}
              </button>
            ))}
          </div>
        </div>

        {/* Stats below canvas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 bg-dark rounded-b-3xl overflow-hidden -mt-4 relative z-10">
          {[
            { num: "10,000+", label: "Systems Installed" },
            { num: "280 MW", label: "Total Capacity" },
            { num: "₹420 Cr", label: "Customer Savings" },
            { num: "1.8L Ton", label: "CO₂ Prevented" },
          ].map((s, i) => (
            <div
              key={i}
              className="py-6 px-6 border-r border-white/10 last:border-r-0 group"
            >
              <p className="font-syne font-extrabold text-2xl text-white group-hover:text-solar transition-colors duration-300">
                {s.num}
              </p>
              <p className="text-xs text-white/40 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
