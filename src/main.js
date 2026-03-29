import * as THREE from 'three';

class SubtleBackground3D {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.particles = null;
    this.time = 0;
    
    this.init();
    this.createParticles();
    this.createFish();
    this.animate();
    this.hideLoadingScreen();
  }

  init() {
    const canvas = document.getElementById('glcanvas');
    
    this.scene = new THREE.Scene();
    
    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 0, 50);
    
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.setClearColor(0x000000, 0);
    
    const ambientLight = new THREE.AmbientLight(0x1e3a5f, 0.3);
    this.scene.add(ambientLight);
  }

  createParticles() {
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 60;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    const colorPalette = [
      new THREE.Color(0x3b82f6),
      new THREE.Color(0x6366f1),
      new THREE.Color(0x8b5cf6)
    ];
    
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 120;
      positions[i + 1] = (Math.random() - 0.5) * 100;
      positions[i + 2] = (Math.random() - 0.5) * 30;
      
      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i] = color.r;
      colors[i + 1] = color.g;
      colors[i + 2] = color.b;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.8,
      transparent: true,
      opacity: 0.3,
      vertexColors: true,
      sizeAttenuation: true
    });
    
    this.particles = new THREE.Points(particleGeometry, particleMaterial);
    this.scene.add(this.particles);
  }

  createFish() {
    this.fish = new THREE.Group();
    
    const bodyGeometry = new THREE.SphereGeometry(1.5, 16, 12);
    bodyGeometry.scale(1.5, 0.6, 0.4);
    
    const bodyMaterial = new THREE.MeshBasicMaterial({
      color: 0xff6b6b,
      transparent: true,
      opacity: 0.15
    });
    
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    this.fish.add(body);
    
    const tailGeometry = new THREE.ConeGeometry(0.8, 2, 6);
    tailGeometry.rotateZ(-Math.PI / 2);
    
    const tailMaterial = new THREE.MeshBasicMaterial({
      color: 0xff6b6b,
      transparent: true,
      opacity: 0.1
    });
    
    const tail = new THREE.Mesh(tailGeometry, tailMaterial);
    tail.position.set(-2.5, 0, 0);
    this.fish.add(tail);
    this.fish.tail = tail;
    
    this.fish.position.set(0, 0, 0);
    this.scene.add(this.fish);
  }

  hideLoadingScreen() {
    setTimeout(() => {
      const loadingScreen = document.getElementById('loadingScreen');
      if (loadingScreen) {
        loadingScreen.classList.add('hidden');
      }
    }, 800);
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    
    this.time += 0.01;
    
    if (this.fish) {
      this.fish.position.x = Math.sin(this.time * 0.3) * 25;
      this.fish.position.y = Math.sin(this.time * 0.2) * 3;
      this.fish.position.z = Math.cos(this.time * 0.3) * 10;
      
      if (this.fish.tail) {
        this.fish.tail.rotation.y = Math.sin(this.time * 3) * 0.2;
      }
    }
    
    if (this.particles) {
      this.particles.rotation.y = this.time * 0.05;
      this.particles.rotation.x = Math.sin(this.time * 0.1) * 0.02;
    }
    
    this.renderer.render(this.scene, this.camera);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new SubtleBackground3D();
});
