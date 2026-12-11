/* ==========================================================================
   SoftTech Solutions — Visor Profesional de Modelos 3D de Blender (.GLB)
   Motor Three.js + GLTFLoader + RoomEnvironment PBR IBL + Fallback file://
   ========================================================================== */

(function () {
  "use strict";

  function base64ToArrayBuffer(b64) {
    const binary = atob(b64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
  }

  class BlenderGLBViewer {
    constructor(canvasContainer, labelsContainer, statusEl) {
      this.container = canvasContainer;
      this.labelsContainer = labelsContainer;
      this.statusEl = statusEl;
      this.initialized = false;
      this.disposed = false;
      this.cache = new Map();
      this.currentGroup = null;
      this.currentModelDef = null;
      this.fallbackPromise = null;
      this.loadToken = 0;

      this.layers = {
        routes: true,
        walls: true,
        labels: true,
        wireframe: false,
        rotate: false
      };

      this.animTargetPos = null;
      this.animTargetLook = null;
      this.labelEls = [];
    }

    init() {
      if (this.initialized) {
        this.resize();
        return true;
      }
      if (!window.THREE || !window.OrbitControls || !window.GLTFLoader) {
        this.showMessage("El motor WebGL / GLTFLoader no está disponible en este navegador.");
        return false;
      }

      const THREE = window.THREE;
      try {
        this.renderer = new THREE.WebGLRenderer({
          antialias: true,
          powerPreference: "high-performance",
          alpha: false
        });
      } catch {
        this.showMessage("WebGL no está habilitado en este dispositivo.");
        return false;
      }

      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.12;
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;

      this.container.insertBefore(this.renderer.domElement, this.container.firstChild);

      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x111f34);

      // Iluminación IBL de estudio para materiales PBR exportados de Blender
      if (window.RoomEnvironment) {
        const pmrem = new THREE.PMREMGenerator(this.renderer);
        this.scene.environment = pmrem.fromScene(new window.RoomEnvironment(), 0.04).texture;
        pmrem.dispose();
      }

      const w = this.container.clientWidth || 840;
      const h = this.container.clientHeight || 520;
      this.camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 160);
      this.camera.position.set(16, 14, 16);

      this.controls = new window.OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.065;
      this.controls.minDistance = 1.4;
      this.controls.maxDistance = 42;
      this.controls.maxPolarAngle = Math.PI / 2 - 0.03;
      this.controls.addEventListener("start", () => {
        this.animTargetPos = null;
        this.animTargetLook = null;
      });

      this.setupStudioLights();
      this.loader = new window.GLTFLoader();

      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.container);
      this.resize();

      this.initialized = true;
      this.animate();
      return true;
    }

    setupStudioLights() {
      const THREE = window.THREE;
      const hemi = new THREE.HemisphereLight(0xf2f7ff, 0x263b59, 0.72);
      this.scene.add(hemi);

      const key = new THREE.DirectionalLight(0xfffaf2, 1.35);
      key.position.set(14, 22, 12);
      key.castShadow = true;
      key.shadow.mapSize.set(2048, 2048);
      key.shadow.camera.near = 1;
      key.shadow.camera.far = 65;
      const d = 16;
      key.shadow.camera.left = -d;
      key.shadow.camera.right = d;
      key.shadow.camera.top = d;
      key.shadow.camera.bottom = -d;
      key.shadow.bias = -0.0005;
      this.scene.add(key);

      const fill = new THREE.DirectionalLight(0x88b4ff, 0.55);
      fill.position.set(-14, 11, -10);
      this.scene.add(fill);
    }

    showMessage(msg) {
      if (this.statusEl) {
        this.statusEl.textContent = msg;
        this.statusEl.hidden = false;
      }
    }

    hideMessage() {
      if (this.statusEl) {
        this.statusEl.hidden = true;
      }
    }

    ensureFileFallbackLoaded() {
      if (window.SOFTTECH_GLB_FALLBACK) return Promise.resolve(window.SOFTTECH_GLB_FALLBACK);
      if (this.fallbackPromise) return this.fallbackPromise;
      this.fallbackPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "assets/models/glb-file-fallback.js";
        s.onload = () => resolve(window.SOFTTECH_GLB_FALLBACK || {});
        s.onerror = () => reject(new Error("No se pudo cargar el respaldo local de modelos 3D."));
        document.head.appendChild(s);
      });
      return this.fallbackPromise;
    }

    loadGlbData(url) {
      if (this.cache.has(url)) {
        return Promise.resolve(this.cache.get(url));
      }

      const filename = url.split("/").pop();
      const loadViaFallback = () =>
        this.ensureFileFallbackLoaded().then(
          (map) =>
            new Promise((resolve, reject) => {
              const b64 = map[filename];
              if (!b64) {
                reject(new Error(`Modelo no encontrado: ${filename}`));
                return;
              }
              const buf = base64ToArrayBuffer(b64);
              this.loader.parse(
                buf,
                "",
                (gltf) => {
                  this.cache.set(url, gltf);
                  resolve(gltf);
                },
                reject
              );
            })
        );

      if (window.location.protocol === "file:") {
        return loadViaFallback();
      }

      return new Promise((resolve, reject) => {
        this.loader.load(
          url,
          (gltf) => {
            this.cache.set(url, gltf);
            resolve(gltf);
          },
          undefined,
          () => {
            loadViaFallback().then(resolve).catch(reject);
          }
        );
      });
    }

    async loadModel(modelDef, onStats) {
      if (!this.init()) return;
      const token = ++this.loadToken;
      this.currentModelDef = modelDef;
      this.showMessage(`Cargando modelo Blender 3D (${modelDef.code})…`);

      try {
        const gltf = await this.loadGlbData(modelDef.file);
        if (token !== this.loadToken) return;

        if (this.currentGroup) {
          this.scene.remove(this.currentGroup);
        }

        const root = gltf.scene.clone(true);
        let meshCount = 0;
        let triCount = 0;

        root.traverse((obj) => {
          if (obj.isMesh) {
            meshCount++;
            const geom = obj.geometry;
            if (geom) {
              triCount += geom.index ? geom.index.count / 3 : (geom.attributes.position?.count || 0) / 3;
            }
            const isGlass = obj.material && obj.material.transparent;
            obj.castShadow = !isGlass;
            obj.receiveShadow = true;
            if (obj.material) {
              obj.material = obj.material.clone();
            }
          }
        });

        this.currentGroup = root;
        this.scene.add(root);
        this.applyLayers();
        this.buildLabels(modelDef.labels3d || []);
        this.focusCamera(modelDef.camera, true);
        this.hideMessage();

        if (typeof onStats === "function") {
          onStats({
            meshes: meshCount,
            triangles: Math.round(triCount)
          });
        }
      } catch (err) {
        if (token !== this.loadToken) return;
        this.showMessage(`Error al cargar el modelo 3D: ${err.message}`);
      }
    }

    focusCamera(camSpec, instant = false) {
      if (!camSpec || !this.camera || !this.controls) return;
      const THREE = window.THREE;
      if (instant) {
        this.camera.position.set(...camSpec.pos);
        this.controls.target.set(...camSpec.target);
        this.controls.update();
        this.animTargetPos = null;
        this.animTargetLook = null;
      } else {
        this.animTargetPos = new THREE.Vector3(...camSpec.pos);
        this.animTargetLook = new THREE.Vector3(...camSpec.target);
      }
    }

    resetCamera() {
      if (this.currentModelDef) {
        this.focusCamera(this.currentModelDef.camera, false);
      }
    }

    toggleAltCamera(useAlt) {
      if (!this.currentModelDef) return;
      this.focusCamera(useAlt && this.currentModelDef.altCamera ? this.currentModelDef.altCamera : this.currentModelDef.camera, false);
    }

    applyLayers() {
      if (!this.currentGroup) return;
      const isUnderNamed = (obj, prefix) => {
        let cur = obj;
        while (cur) {
          if (cur.name && cur.name.startsWith(prefix)) return true;
          cur = cur.parent;
        }
        return false;
      };

      this.currentGroup.traverse((obj) => {
        if (obj.name && obj.name.startsWith("Route_")) {
          obj.visible = this.layers.routes;
        } else if (obj.name && obj.name.startsWith("Wall_")) {
          obj.visible = this.layers.walls;
        }
        if (obj.isMesh && obj.material) {
          obj.material.wireframe = this.layers.wireframe;
          if (isUnderNamed(obj, "Route_")) obj.visible = this.layers.routes;
          if (isUnderNamed(obj, "Wall_")) obj.visible = this.layers.walls;
        }
      });
    }

    setLayer(layer, value) {
      this.layers[layer] = value;
      if (layer === "rotate" && this.controls) {
        this.controls.autoRotate = value;
      } else if (layer !== "labels") {
        this.applyLayers();
      }
    }

    buildLabels(labels) {
      this.labelsContainer.innerHTML = "";
      this.labelEls = labels.map((lbl) => {
        const el = document.createElement("span");
        const toneCls =
          lbl.tone === "green"
            ? "v3d-tag--green"
            : lbl.tone === "red"
              ? "v3d-tag--red"
              : lbl.tone === "amber"
                ? "v3d-tag--amber"
                : "";
        el.className = `v3d-tag ${toneCls}`;
        el.textContent = lbl.text;
        this.labelsContainer.appendChild(el);
        return { el, pos: new window.THREE.Vector3(...lbl.pos) };
      });
    }

    updateLabels() {
      if (!this.layers.labels) {
        this.labelsContainer.style.display = "none";
        return;
      }
      this.labelsContainer.style.display = "block";
      const w = this.container.clientWidth;
      const h = this.container.clientHeight;
      this.labelEls.forEach(({ el, pos }) => {
        const p = pos.clone().project(this.camera);
        if (p.z > 1 || p.z < -1) {
          el.style.display = "none";
          return;
        }
        const x = (p.x * 0.5 + 0.5) * w;
        const y = (-p.y * 0.5 + 0.5) * h;
        if (x < -40 || x > w + 40 || y < -20 || y > h + 20) {
          el.style.display = "none";
          return;
        }
        el.style.display = "block";
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
      });
    }

    resize() {
      if (!this.renderer || !this.camera) return;
      const w = this.container.clientWidth || 840;
      const h = this.container.clientHeight || 520;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    }

    animate() {
      if (this.disposed) return;
      requestAnimationFrame(() => this.animate());

      if (this.animTargetPos && this.animTargetLook) {
        this.camera.position.lerp(this.animTargetPos, 0.085);
        this.controls.target.lerp(this.animTargetLook, 0.085);
        if (this.camera.position.distanceTo(this.animTargetPos) < 0.04) {
          this.animTargetPos = null;
          this.animTargetLook = null;
        }
      }

      this.controls.autoRotate = this.layers.rotate;
      this.controls.autoRotateSpeed = 0.85;
      this.controls.update();
      this.renderer.render(this.scene, this.camera);
      this.updateLabels();
    }
  }

  window.SoftTechBlenderViewer = BlenderGLBViewer;
})();
