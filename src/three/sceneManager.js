import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export class StudioSceneManager {
  constructor(container) {
    this.container = container;
    this.carGroup = null;
    this.autoRotate = false;
    this.cameraLerp = null;

    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0c0e13');
    this.scene.fog = new THREE.FogExp2('#0c0e13', 0.032);

    // Camera
    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;
    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    this.camera.position.set(4.6, 2.0, 4.9);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      preserveDrawingBuffer: true, // allows screenshot export
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    // Studio Reflections
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 2.1;
    this.controls.maxDistance = 12;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.target.set(0, 0.55, 0);

    // Lights & Stage
    this._setupLights();
    this._setupStage();

    // Resize observer
    this._onResize = this._handleResize.bind(this);
    window.addEventListener('resize', this._onResize);

    // Start render loop
    this._animate();
  }

  _setupLights() {
    this.hemiLight = new THREE.HemisphereLight('#ffffff', '#1b2029', 0.65);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight('#ffffff', 2.4);
    this.keyLight.position.set(5, 8, 5);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 25;
    const d = 4.5;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.0005;
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight('#6da8ff', 1.1);
    this.rimLight.position.set(-5, 4, -5);
    this.scene.add(this.rimLight);

    this.accentLight = new THREE.PointLight('#ff6a33', 0, 14);
    this.accentLight.position.set(-3, 2, 3);
    this.scene.add(this.accentLight);
  }

  _setupStage() {
    // Matte studio floor
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(30, 64),
      new THREE.MeshStandardMaterial({
        color: '#0e1117',
        roughness: 0.72,
        metalness: 0.18,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Turntable plinth
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.32, 0.06, 64),
      new THREE.MeshStandardMaterial({
        color: '#171b24',
        roughness: 0.35,
        metalness: 0.65,
      })
    );
    plinth.position.y = -0.03;
    plinth.receiveShadow = true;
    this.scene.add(plinth);

    // Glowing turntable ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(3.17, 3.21, 72),
      new THREE.MeshBasicMaterial({
        color: '#3b82f6',
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.002;
    this.scene.add(ring);
    this.turntableRing = ring;
  }

  setCar(newCarGroup) {
    if (this.carGroup) {
      this.scene.remove(this.carGroup);
      this.carGroup.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    }
    this.carGroup = newCarGroup;
    this.scene.add(this.carGroup);
  }

  setEnvironmentPreset(preset) {
    if (preset === 'showroom') {
      this.scene.background.set('#0c0e13');
      this.scene.fog.color.set('#0c0e13');
      this.keyLight.color.set('#ffffff');
      this.keyLight.intensity = 2.4;
      this.rimLight.color.set('#6da8ff');
      this.rimLight.intensity = 1.1;
      this.accentLight.intensity = 0;
      this.turntableRing.material.color.set('#3b82f6');
      this.renderer.toneMappingExposure = 1.15;
    } else if (preset === 'sunset') {
      this.scene.background.set('#1a1118');
      this.scene.fog.color.set('#1a1118');
      this.keyLight.color.set('#ffaa66');
      this.keyLight.intensity = 2.8;
      this.rimLight.color.set('#8b5cf6');
      this.rimLight.intensity = 1.4;
      this.accentLight.color.set('#ff5500');
      this.accentLight.intensity = 1.6;
      this.turntableRing.material.color.set('#f59e0b');
      this.renderer.toneMappingExposure = 1.1;
    } else if (preset === 'neon') {
      this.scene.background.set('#060710');
      this.scene.fog.color.set('#060710');
      this.keyLight.color.set('#00e5ff');
      this.keyLight.intensity = 1.8;
      this.rimLight.color.set('#ff007f');
      this.rimLight.intensity = 2.0;
      this.accentLight.color.set('#a855f7');
      this.accentLight.intensity = 2.4;
      this.turntableRing.material.color.set('#ec4899');
      this.renderer.toneMappingExposure = 1.2;
    } else if (preset === 'track') {
      this.scene.background.set('#18202c');
      this.scene.fog.color.set('#18202c');
      this.keyLight.color.set('#fff9ed');
      this.keyLight.intensity = 3.0;
      this.rimLight.color.set('#93c5fd');
      this.rimLight.intensity = 0.9;
      this.accentLight.intensity = 0;
      this.turntableRing.material.color.set('#10b981');
      this.renderer.toneMappingExposure = 1.25;
    }
  }

  setCameraPreset(preset) {
    const presets = {
      hero: { pos: [4.6, 1.95, 4.9], target: [0, 0.55, 0] },
      front: { pos: [0, 1.25, 5.4], target: [0, 0.55, 0] },
      side: { pos: [5.8, 1.15, 0], target: [0, 0.55, 0] },
      rear: { pos: [0, 1.35, -5.4], target: [0, 0.55, 0] },
      top: { pos: [0.01, 6.8, 0.6], target: [0, 0.4, 0] },
      wheel: { pos: [2.6, 0.65, 1.85], target: [0.85, 0.36, 1.25] },
      interior: { pos: [0.42, 1.18, -0.55], target: [0.22, 0.82, 0.6] },
    };
    const p = presets[preset] || presets.hero;
    this.cameraLerp = {
      targetPos: new THREE.Vector3(...p.pos),
      targetLook: new THREE.Vector3(...p.target),
      progress: 0,
    };
  }

  setAutoRotate(enabled) {
    this.autoRotate = enabled;
    this.controls.autoRotate = enabled;
    this.controls.autoRotateSpeed = 1.4;
  }

  captureScreenshot() {
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL('image/png');
  }

  _handleResize() {
    if (!this.container) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w === 0 || h === 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  _animate() {
    requestAnimationFrame(() => this._animate());

    if (this.cameraLerp) {
      this.cameraLerp.progress += 0.08;
      this.camera.position.lerp(this.cameraLerp.targetPos, 0.12);
      this.controls.target.lerp(this.cameraLerp.targetLook, 0.12);
      if (this.cameraLerp.progress >= 1.5) {
        this.cameraLerp = null;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}
