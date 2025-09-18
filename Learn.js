import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Create a scene
const scene = new THREE.Scene();

//Camera
const camera = new THREE.PerspectiveCamera(
  75 /* angle at which camera captures it , less number more zoom*/,
  window.innerWidth / window.innerHeight,
  0.1 /* near distance that your camera can see */ ,
  1000 /* far distance that your camera can see */
);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
});

const geometry = new THREE.BoxGeometry(1,1,1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);