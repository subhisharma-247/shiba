// Import Three.js core + helpers
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// === 1. Container Setup ===
const container = document.querySelector('#scene-container');

// === 2. Scene ===
const scene = new THREE.Scene();
scene.background = new THREE.Color('skyblue');

// === 3. Camera ===
const camera = new THREE.PerspectiveCamera(
  35, 
  container.clientWidth / container.clientHeight,
  0.1,
  100
);
camera.position.set(0, 2, 10);

// === 4. Renderer ===
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// === 5. Controls ===
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // smooth camera movement

// === 6. Lights ===
const ambient = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambient);

const directional = new THREE.DirectionalLight(0xffffff, 1);
directional.position.set(10, 10, 10);
scene.add(directional);

// === 7. Load 3D Model ===
const loader = new GLTFLoader();
loader.load(
  './shiba/scene.gltf', // <-- change this path to your friend's model
  (gltf) => {
    const model = gltf.scene;
    model.position.set(0, -1, 0);
    model.scale.set(2, 2, 2);
    scene.add(model);
  },
  undefined,
  (error) => {
    console.error('Error loading model:', error);
  }
);

// === 8. Resize Handling ===
window.addEventListener('resize', () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});

// === 9. Animation Loop ===
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();