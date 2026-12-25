import * as THREE from "three";

// Low-orbit survey scene: an imaging satellite scans contoured terrain.
// Loaded lazily on the home hero; GeoScene.astro is the static fallback.

const COLORS = {
  low: 0x05140f,
  mid: 0x0a261e,
  high: 0x123a2c,
  contour: 0xff9159,
  teal: 0x6ad9c1,
  fog: 0x081c17,
  sat: 0xd7e3dc,
  panel: 0x1c5345,
  orange: 0xff9159,
  ice: 0xe9f1ea,
};

function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

function glowTexture(inner: string, outer: string): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (ctx) {
    const grade = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grade.addColorStop(0, inner);
    grade.addColorStop(0.25, inner);
    grade.addColorStop(1, outer);
    ctx.fillStyle = grade;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function solarTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 112;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#123a30";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "rgba(106,217,193,0.55)";
    ctx.lineWidth = 2;
    for (let x = 0; x <= c.width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, c.height);
      ctx.stroke();
    }
    for (let y = 0; y <= c.height; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(c.width, y);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(233,241,234,0.7)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, c.width - 4, c.height - 4);
  }
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function initTerrain(canvas: HTMLCanvasElement): () => void {
  const container = canvas.parentElement;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 360);
  camera.position.set(0, 10, 15);
  camera.lookAt(0, 1.2, -25);

  scene.add(new THREE.HemisphereLight(0xa6d6c5, 0x04100c, 1.9));
  const sunLight = new THREE.DirectionalLight(0xfff1e2, 2.1);
  sunLight.position.set(9, 16, 8);
  scene.add(sunLight);
  const beaconLight = new THREE.PointLight(COLORS.orange, 1.8, 12, 2);
  beaconLight.position.set(5.4, 10.8, -4);
  scene.add(beaconLight);

  // --- Stars ------------------------------------------------------------------
  const rand = seededRandom(20260118);
  const starCount = 210;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);
  const ice = new THREE.Color(COLORS.ice);
  const teal = new THREE.Color(COLORS.teal);
  const orange = new THREE.Color(COLORS.orange);
  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] = (rand() - 0.5) * 170;
    starPositions[i * 3 + 1] = 10 + rand() * 55;
    starPositions[i * 3 + 2] = -115 + rand() * 80;
    const roll = rand();
    const tint = roll > 0.9 ? orange : roll > 0.74 ? teal : ice;
    starColors[i * 3] = tint.r;
    starColors[i * 3 + 1] = tint.g;
    starColors[i * 3 + 2] = tint.b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({
      size: 0.26,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      sizeAttenuation: true,
      fog: false,
    }),
  );
  scene.add(stars);

  // Orbit arc behind the satellite
  const orbitCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-34, 17, -40),
    new THREE.Vector3(-16, 23, -34),
    new THREE.Vector3(6, 24, -28),
    new THREE.Vector3(28, 19, -24),
    new THREE.Vector3(46, 12, -22),
  ]);
  const orbitLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(orbitCurve.getPoints(90)),
    new THREE.LineDashedMaterial({
      color: COLORS.teal,
      transparent: true,
      opacity: 0.32,
      dashSize: 1.2,
      gapSize: 1.1,
    }),
  );
  orbitLine.computeLineDistances();
  scene.add(orbitLine);

  // --- Terrain ----------------------------------------------------------------
  const scanUniform = { value: -50 };
  const terrainMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: scanUniform,
      uLow: { value: new THREE.Color(COLORS.low) },
      uMid: { value: new THREE.Color(COLORS.mid) },
      uHigh: { value: new THREE.Color(COLORS.high) },
      uContour: { value: new THREE.Color(COLORS.contour) },
      uTeal: { value: new THREE.Color(COLORS.teal) },
      uFog: { value: new THREE.Color(COLORS.fog) },
    },
    vertexShader: `
      uniform float uTime;
      varying float vHeight;
      varying vec3 vWorld;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += amp * noise(p);
          p = rot * p * 2.03;
          amp *= 0.5;
        }
        return v;
      }
      float terrainHeight(vec2 p) {
        float ridge = pow(fbm(p * 0.028 + vec2(3.2, 7.1)), 1.5) * 7.4;
        ridge += fbm(p * 0.085 + vec2(-1.0, 2.0)) * 1.25;
        ridge += sin(p.x * 0.07 + p.y * 0.03) * 0.5;
        return ridge;
      }

      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        float h = terrainHeight(world.xz);
        world.y += h;
        vHeight = h;
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uLow;
      uniform vec3 uMid;
      uniform vec3 uHigh;
      uniform vec3 uContour;
      uniform vec3 uTeal;
      uniform vec3 uFog;
      varying float vHeight;
      varying vec3 vWorld;

      void main() {
        float h = vHeight;
        vec3 color = mix(uLow, uMid, smoothstep(0.6, 3.2, h));
        color = mix(color, uHigh, smoothstep(3.2, 7.2, h));

        float dist = length(vWorld.xz - cameraPosition.xz);
        float fade = 1.0 - smoothstep(45.0, 130.0, dist);

        // Thin topographic contour lines
        float band = h * 0.65;
        float iso = abs(fract(band + 0.5) - 0.5);
        float isoW = fwidth(band) * 1.25 + 0.004;
        float contour = 1.0 - smoothstep(0.0, isoW, iso);
        color = mix(color, uContour, contour * 0.42 * fade);

        // Survey grid, one pixel wide at any distance
        vec2 gridUV = vWorld.xz / 18.0;
        vec2 gf = abs(fract(gridUV + 0.5) - 0.5) / max(fwidth(gridUV), vec2(0.0001));
        float grid = 1.0 - min(min(gf.x, gf.y), 1.0);
        color = mix(color, uTeal, grid * 0.16 * fade);

        // Moving scan swath
        float scanAxis = vWorld.x + vWorld.z * 0.35 - uTime;
        float swath = 1.0 - smoothstep(0.0, 6.0, abs(scanAxis));
        color += uTeal * swath * 0.055 * fade;
        float scanLine = 1.0 - smoothstep(0.0, fwidth(scanAxis) * 2.0, abs(scanAxis));
        color += uTeal * scanLine * 0.22 * fade;

        // Localized target reticle (two rings)
        float td = length(vWorld.xz - vec2(-4.0, -22.0));
        float tw = fwidth(td) * 1.4 + 0.03;
        float rings = max(
          1.0 - smoothstep(0.0, tw, abs(td - 8.0)),
          1.0 - smoothstep(0.0, tw, abs(td - 4.0))
        );
        color = mix(color, uContour, rings * 0.38 * fade);

        float fogF = smoothstep(32.0, 130.0, dist);
        color = mix(color, uFog, fogF * 0.95);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
  const terrainGeo = new THREE.PlaneGeometry(260, 140, 190, 105);
  terrainGeo.rotateX(-Math.PI / 2);
  const terrain = new THREE.Mesh(terrainGeo, terrainMaterial);
  terrain.position.set(0, 0, -65);
  scene.add(terrain);

  // --- Satellite --------------------------------------------------------------
  const satellite = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: COLORS.sat,
    roughness: 0.42,
    metalness: 0.45,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x1a2f27,
    roughness: 0.7,
    metalness: 0.25,
  });
  const orangeMat = new THREE.MeshBasicMaterial({ color: COLORS.orange });
  const tealMat = new THREE.MeshBasicMaterial({ color: COLORS.teal });

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.72, 0.72), bodyMat);
  satellite.add(body);

  const bus = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.1, 0.5), darkMat);
  bus.position.set(0, 0.4, 0.05);
  satellite.add(bus);

  const sensor = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 0.62, 14), darkMat);
  sensor.position.set(-0.22, -0.62, 0.08);
  satellite.add(sensor);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.06, 14), tealMat);
  lens.position.set(-0.22, -0.94, 0.08);
  satellite.add(lens);

  const solarMap = solarTexture();
  const panelMat = new THREE.MeshStandardMaterial({
    map: solarMap,
    color: 0xffffff,
    roughness: 0.55,
    metalness: 0.25,
    side: THREE.DoubleSide,
  });
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 0.95), panelMat);
    wing.position.set(side * 1.95, 0, 0.02);
    satellite.add(wing);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.08), darkMat);
    arm.position.set(side * 0.78, 0, 0);
    satellite.add(arm);
  }

  const dishMast = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.55, 6), bodyMat);
  dishMast.position.set(0.22, 0.62, 0.06);
  dishMast.rotation.z = -0.4;
  satellite.add(dishMast);
  const dish = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 0.24, 14, 1, true),
    new THREE.MeshStandardMaterial({
      color: COLORS.sat,
      roughness: 0.5,
      metalness: 0.4,
      side: THREE.DoubleSide,
    }),
  );
  dish.position.set(0.36, 0.88, 0.08);
  dish.rotation.set(0.6, 0, -0.4);
  satellite.add(dish);

  const beaconGlowTex = glowTexture("rgba(255,145,89,0.95)", "rgba(255,145,89,0)");
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), orangeMat);
  beacon.position.set(0.36, 1.02, 0.08);
  satellite.add(beacon);
  const beaconGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: beaconGlowTex,
      color: COLORS.orange,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    }),
  );
  beaconGlow.position.copy(beacon.position);
  beaconGlow.scale.setScalar(1.2);
  satellite.add(beaconGlow);

  // Sensor scan cone pointing toward the terrain.
  const coneGeo = new THREE.CylinderGeometry(0.12, 4.6, 16, 24, 1, true);
  coneGeo.translate(0, -8, 0);
  const cone = new THREE.Mesh(
    coneGeo,
    new THREE.MeshBasicMaterial({
      color: COLORS.teal,
      transparent: true,
      opacity: 0.045,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      fog: false,
    }),
  );
  cone.position.set(-0.22, -0.96, 0.08);
  satellite.add(cone);

  satellite.rotation.set(0.22, -0.38, -0.24);
  const satBase = { x: 5.7, y: 10.6, z: -6.5 };
  satellite.position.set(satBase.x, satBase.y, satBase.z);
  scene.add(satellite);

  // --- Resize + loop ----------------------------------------------------------
  let raf = 0;
  let running = false;
  let onScreen = true;
  let reduced = reduceMotion.matches;
  let firstFrame = true;
  let elapsed = 0;
  let lastFrame = 0;

  const resize = () => {
    const host = canvas.parentElement;
    if (!host) return;
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    const portrait = aspect < 0.92;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, portrait ? 1.35 : 1.65));
    renderer.setSize(width, height, false);
    camera.aspect = aspect;
    camera.fov = portrait ? 52 : 38;
    camera.updateProjectionMatrix();
    if (portrait) {
      satellite.scale.setScalar(0.46);
      satellite.position.set(1.65, 12.2, -8);
    } else {
      satellite.scale.setScalar(0.64);
      satellite.position.set(satBase.x, satBase.y, satBase.z);
    }
  };

  const observer = new ResizeObserver(resize);
  if (container) observer.observe(container);
  resize();

  const paint = (t: number) => {
    // Sweep travels across the terrain in a 16 s loop.
    scanUniform.value = ((t * 0.35) % 1) * 130 - 65;
    satellite.position.y = (camera.aspect < 0.92 ? 12.2 : satBase.y) + Math.sin(t * 0.7) * 0.14;
    satellite.rotation.y = -0.38 + Math.sin(t * 0.22) * 0.1;
    satellite.rotation.x = 0.22 + Math.sin(t * 0.36) * 0.04;
    beaconGlow.material.opacity = 0.72 + Math.sin(t * 2.1) * 0.14;
    stars.rotation.y = t * 0.003;
    renderer.render(scene, camera);
    if (firstFrame) {
      firstFrame = false;
      canvas.classList.add("is-ready");
      container?.classList.add("is-webgl");
    }
  };

  const frame = (now: number) => {
    if (!running) return;
    elapsed += (now - lastFrame) / 1000;
    lastFrame = now;
    paint(elapsed);
    raf = window.requestAnimationFrame(frame);
  };
  const start = () => {
    if (running || reduced || !onScreen || document.hidden) return;
    running = true;
    lastFrame = performance.now();
    raf = window.requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    window.cancelAnimationFrame(raf);
  };

  const intersection = new IntersectionObserver(
    (entries) => {
      onScreen = entries.some((entry) => entry.isIntersecting);
      if (onScreen) start();
      else stop();
    },
    { threshold: 0.01 },
  );
  if (container) intersection.observe(container);

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };
  document.addEventListener("visibilitychange", onVisibility);
  const onMotionChange = (event: MediaQueryListEvent) => {
    reduced = event.matches;
    if (reduced) stop();
    else start();
  };
  reduceMotion.addEventListener("change", onMotionChange);

  paint(0);
  start();

  return () => {
    stop();
    observer.disconnect();
    intersection.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    reduceMotion.removeEventListener("change", onMotionChange);
    scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else material?.dispose();
    });
    solarMap.dispose();
    beaconGlowTex.dispose();
    renderer.dispose();
  };
}
