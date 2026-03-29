import * as THREE from 'three';

class FishAnimation {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.fish = null;
    this.particles = [];
    this.time = 0;
    this.mouseX = 0;
    this.mouseY = 0;
    this.targetRotationX = 0;
    this.targetRotationY = 0;
    
    this.init();
    this.createFish();
    this.createBubbles();
    this.createParticles();
    this.setupMouseTracking();
    this.animate();
    this.setupResize();
    this.hideLoadingScreen();
  }

  init() {
    const canvas = document.getElementById('glcanvas');
    
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x020617, 0.015);
    
    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 0, 50);
    
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    
    const ambientLight = new THREE.AmbientLight(0x404080, 0.4);
    this.scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0x3b82f6, 0.6);
    directionalLight.position.set(5, 10, 7);
    this.scene.add(directionalLight);
    
    const pointLight1 = new THREE.PointLight(0x8b5cf6, 0.8, 100);
    pointLight1.position.set(-20, 20, 10);
    this.scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0xec4899, 0.5, 100);
    pointLight2.position.set(20, -10, 20);
    this.scene.add(pointLight2);
  }

  createFish() {
    this.fish = new THREE.Group();
    
    const bodyGeometry = new THREE.SphereGeometry(2, 32, 24);
    bodyGeometry.scale(1.8, 0.8, 0.6);
    
    const bodyMaterial = new THREE.MeshPhongMaterial({
      color: 0xff6b6b,
      emissive: 0x331111,
      shininess: 100,
      transparent: true,
      opacity: 0.85
    });
    
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    this.fish.add(body);
    
    const headGeometry = new THREE.SphereGeometry(1.2, 24, 18);
    headGeometry.scale(1, 0.7, 0.5);
    
    const head = new THREE.Mesh(headGeometry, bodyMaterial);
    head.position.set(2.5, 0.2, 0);
    this.fish.add(head);
    
    const tailGeometry = new THREE.ConeGeometry(1.2, 3, 8);
    tailGeometry.rotateZ(-Math.PI / 2);
    
    const tailMaterial = new THREE.MeshPhongMaterial({
      color: 0xff5252,
      emissive: 0x331111,
      shininess: 80,
      transparent: true,
      opacity: 0.8
    });
    
    const tail = new THREE.Mesh(tailGeometry, tailMaterial);
    tail.position.set(-3.5, 0, 0);
    this.fish.add(tail);
    this.fish.tail = tail;
    
    const finMaterial = new THREE.MeshPhongMaterial({
      color: 0xff8a8a,
      emissive: 0x221111,
      shininess: 60,
      transparent: true,
      opacity: 0.7,
      side: THREE.DoubleSide
    });
    
    const topFinGeometry = new THREE.ConeGeometry(0.6, 1.5, 4);
    const topFin = new THREE.Mesh(topFinGeometry, finMaterial);
    topFin.position.set(0, 1.2, 0);
    topFin.rotation.x = 0.3;
    this.fish.add(topFin);
    this.fish.topFin = topFin;
    
    const sideFinGeometry = new THREE.ConeGeometry(0.4, 1.2, 4);
    
    const leftFin = new THREE.Mesh(sideFinGeometry, finMaterial);
    leftFin.position.set(0.5, -0.3, 1.2);
    leftFin.rotation.set(0.5, 0.3, 0.8);
    this.fish.add(leftFin);
    this.fish.leftFin = leftFin;
    
    const rightFin = new THREE.Mesh(sideFinGeometry, finMaterial);
    rightFin.position.set(0.5, -0.3, -1.2);
    rightFin.rotation.set(-0.5, -0.3, -0.8);
    this.fish.add(rightFin);
    this.fish.rightFin = rightFin;
    
    const eyeGeometry = new THREE.SphereGeometry(0.25, 16, 12);
    const eyeMaterial = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      emissive: 0x222222,
      shininess: 150
    });
    
    const pupilGeometry = new THREE.SphereGeometry(0.12, 12, 8);
    const pupilMaterial = new THREE.MeshPhongMaterial({
      color: 0x000000,
      shininess: 200
    });
    
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(2.8, 0.5, 0.5);
    this.fish.add(leftEye);
    
    const leftPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
    leftPupil.position.set(3, 0.5, 0.55);
    this.fish.add(leftPupil);
    
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(2.8, 0.5, -0.5);
    this.fish.add(rightEye);
    
    const rightPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
    rightPupil.position.set(3, 0.5, -0.55);
    this.fish.add(rightPupil);
    
    const stripeGeometry = new THREE.BoxGeometry(3, 0.08, 0.5);
    const stripeMaterial = new THREE.MeshPhongMaterial({
      color: 0xffcccc,
      emissive: 0x221111,
      transparent: true,
      opacity: 0.6
    });
    
    for (let i = 0; i < 4; i++) {
      const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
      stripe.position.set(-1 + i * 0.8, 0.5, 0.4);
      stripe.rotation.z = 0.2;
      this.fish.add(stripe);
    }
    
    this.fish.position.set(0, 0, 0);
    this.fish.rotation.y = Math.PI / 6;
    
    this.scene.add(this.fish);
  }

  createBubbles() {
    const bubbleGeometry = new THREE.SphereGeometry(0.3, 16, 12);
    const bubbleMaterial = new THREE.MeshPhongMaterial({
      color: 0x88ccff,
      transparent: true,
      opacity: 0.3,
      emissive: 0x224466,
      shininess: 100
    });
    
    for (let i = 0; i < 40; i++) {
      const bubble = new THREE.Mesh(bubbleGeometry, bubbleMaterial.clone());
      bubble.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 40
      );
      bubble.scale.setScalar(0.2 + Math.random() * 0.6);
      bubble.userData = {
        speed: 0.02 + Math.random() * 0.025,
        wobbleSpeed: 0.5 + Math.random() * 1,
        originalY: bubble.position.y
      };
      this.particles.push(bubble);
      this.scene.add(bubble);
    }
  }

  createParticles() {
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 100;
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 100;
      positions[i + 1] = (Math.random() - 0.5) * 100;
      positions[i + 2] = (Math.random() - 0.5) * 50;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x6366f1,
      size: 0.3,
      transparent: true,
      opacity: 0.4,
      sizeAttenuation: true
    });
    
    this.particles3D = new THREE.Points(particleGeometry, particleMaterial);
    this.scene.add(this.particles3D);
  }

  setupMouseTracking() {
    document.addEventListener('mousemove', (event) => {
      this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      this.mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });
  }

  setupResize() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  hideLoadingScreen() {
    setTimeout(() => {
      const loadingScreen = document.getElementById('loadingScreen');
      if (loadingScreen) {
        loadingScreen.classList.add('hidden');
      }
    }, 1500);
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    
    this.time += 0.016;
    
    if (this.fish) {
      const swimSpeed = 0.4;
      
      this.fish.position.x = Math.sin(this.time * swimSpeed) * 25;
      this.fish.position.y = Math.sin(this.time * 0.25) * 4 + Math.sin(this.time * 1.2) * 1.5;
      this.fish.position.z = Math.cos(this.time * swimSpeed) * 12;
      
      const tailWave = Math.sin(this.time * 7) * 0.3;
      if (this.fish.tail) {
        this.fish.tail.rotation.y = tailWave;
      }
      
      const finWave = Math.sin(this.time * 3.5) * 0.2;
      if (this.fish.topFin) {
        this.fish.topFin.rotation.z = finWave;
      }
      if (this.fish.leftFin) {
        this.fish.leftFin.rotation.z = 0.8 + finWave * 2;
      }
      if (this.fish.rightFin) {
        this.fish.rightFin.rotation.z = -0.8 - finWave * 2;
      }
      
      const bodyWave = Math.sin(this.time * 5) * 0.04;
      if (this.fish.children[0]) {
        this.fish.children[0].rotation.z = bodyWave;
      }
      
      const faceDirection = Math.atan2(
        Math.cos(this.time * swimSpeed) * swimSpeed * 25,
        -Math.sin(this.time * swimSpeed) * 12
      );
      
      this.targetRotationY = faceDirection + Math.PI / 6;
      this.targetRotationX = Math.sin(this.time * 0.25) * 0.08;
      
      this.fish.rotation.y += (this.targetRotationY - this.fish.rotation.y) * 0.015;
      this.fish.rotation.x += (this.targetRotationX - this.fish.rotation.x) * 0.015;
      
      const parallaxX = this.mouseX * 1.5;
      const parallaxY = this.mouseY * 1.5;
      this.camera.position.x += (parallaxX - this.camera.position.x) * 0.015;
      this.camera.position.y += (parallaxY - this.camera.position.y) * 0.015;
      this.camera.lookAt(this.fish.position);
    }
    
    this.particles.forEach((bubble) => {
      bubble.position.y += bubble.userData.speed;
      bubble.position.x += Math.sin(this.time * bubble.userData.wobbleSpeed) * 0.015;
      
      if (bubble.position.y > 45) {
        bubble.position.y = -45;
        bubble.position.x = (Math.random() - 0.5) * 100;
      }
      
      bubble.material.opacity = 0.2 + Math.sin(this.time * 1.5) * 0.08;
    });
    
    if (this.particles3D) {
      this.particles3D.rotation.y = this.time * 0.02;
      this.particles3D.rotation.x = Math.sin(this.time * 0.1) * 0.05;
    }
    
    this.renderer.render(this.scene, this.camera);
  }
}

class FloatingCards3D {
  constructor(canvasId, cardData, options = {}) {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.cards = [];
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.clock = new THREE.Clock();
    this.cardData = cardData;
    this.options = {
      columns: options.columns || 3,
      spacing: options.spacing || 4,
      cardWidth: options.cardWidth || 5,
      cardHeight: options.cardHeight || 3,
      ...options
    };
    
    this.init(canvasId);
    this.createCards();
    this.setupEventListeners();
    this.animate();
    this.setupResize();
  }

  init(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 0, 20);
    
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    
    const ambientLight = new THREE.AmbientLight(0x404080, 0.6);
    this.scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 10);
    this.scene.add(directionalLight);
    
    const pointLight = new THREE.PointLight(0x3b82f6, 1, 50);
    pointLight.position.set(-10, 10, 10);
    this.scene.add(pointLight);
  }

  createCards() {
    const cols = this.options.columns;
    const spacing = this.options.spacing;
    
    this.cardData.forEach((data, index) => {
      const card = this.createCard(data);
      const row = Math.floor(index / cols);
      const col = index % cols;
      
      const offsetX = (cols - 1) * spacing / 2;
      const offsetY = (Math.ceil(this.cardData.length / cols) - 1) * spacing / 2;
      
      card.position.set(
        col * spacing - offsetX,
        -row * spacing + offsetY,
        0
      );
      
      card.userData = { 
        index, 
        originalPosition: card.position.clone(),
        hovered: false,
        title: data.title
      };
      
      this.cards.push(card);
      this.scene.add(card);
    });
  }

  createCard(data) {
    const card = new THREE.Group();
    
    const geometry = new THREE.BoxGeometry(
      this.options.cardWidth,
      this.options.cardHeight,
      0.2
    );
    
    const baseColor = new THREE.Color(data.color || 0x3b82f6);
    const darkColor = new THREE.Color(0x0f172a);
    
    const material = new THREE.MeshPhongMaterial({
      color: darkColor,
      emissive: baseColor,
      emissiveIntensity: 0.15,
      shininess: 100,
      transparent: true,
      opacity: 0.9
    });
    
    const mesh = new THREE.Mesh(geometry, material);
    card.add(mesh);
    
    const edgeGeometry = new THREE.EdgesGeometry(geometry);
    const edgeMaterial = new THREE.LineBasicMaterial({ 
      color: baseColor,
      linewidth: 1
    });
    const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
    card.add(edges);
    
    const glowGeometry = new THREE.PlaneGeometry(
      this.options.cardWidth + 1,
      this.options.cardHeight + 1
    );
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: baseColor,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    glow.position.z = -0.2;
    card.add(glow);
    
    for (let i = 0; i < 3; i++) {
      const orbGeometry = new THREE.SphereGeometry(0.15, 12, 12);
      const orbMaterial = new THREE.MeshBasicMaterial({
        color: baseColor,
        transparent: true,
        opacity: 0.5
      });
      const orb = new THREE.Mesh(orbGeometry, orbMaterial);
      orb.position.set(
        (Math.random() - 0.5) * (this.options.cardWidth - 1),
        (Math.random() - 0.5) * (this.options.cardHeight - 1),
        0.3
      );
      orb.userData = {
        speed: 0.5 + Math.random() * 1,
        offset: Math.random() * Math.PI * 2
      };
      card.add(orb);
    }
    
    card.mesh = mesh;
    card.edges = edges;
    card.glow = glow;
    card.baseColor = baseColor;
    
    return card;
  }

  setupEventListeners() {
    document.addEventListener('mousemove', (event) => {
      this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    document.querySelectorAll('.skill-card-3d, .certification-card-3d, .education-card-3d').forEach((domCard, index) => {
      domCard.addEventListener('mouseenter', () => {
        if (this.cards[index]) {
          this.cards[index].userData.hovered = true;
        }
      });
      
      domCard.addEventListener('mouseleave', () => {
        if (this.cards[index]) {
          this.cards[index].userData.hovered = false;
        }
      });
    });
  }

  setupResize() {
    window.addEventListener('resize', () => {
      if (this.camera) {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
      }
      if (this.renderer) {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
      }
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    
    const time = this.clock.getElapsedTime();
    
    this.cards.forEach((card, index) => {
      const isHovered = card.userData.hovered;
      const targetScale = isHovered ? 1.1 : 1;
      const targetZ = isHovered ? 1.5 : 0;
      
      card.scale.x += (targetScale - card.scale.x) * 0.1;
      card.scale.y += (targetScale - card.scale.y) * 0.1;
      card.scale.z += (targetScale - card.scale.z) * 0.1;
      card.position.z += (targetZ - card.position.z) * 0.1;
      
      card.rotation.y = Math.sin(time * 0.4 + index) * 0.015;
      card.rotation.x = Math.cos(time * 0.3 + index) * 0.01;
      
      if (isHovered) {
        card.mesh.material.emissiveIntensity = 0.3 + Math.sin(time * 3) * 0.1;
      } else {
        card.mesh.material.emissiveIntensity = 0.1 + Math.sin(time * 0.5 + index) * 0.03;
      }
      
      card.children.forEach((child) => {
        if (child.userData && child.userData.speed) {
          child.position.x += Math.sin(time * child.userData.speed + child.userData.offset) * 0.003;
          child.position.y += Math.cos(time * child.userData.speed * 0.5 + child.userData.offset) * 0.002;
          child.material.opacity = 0.3 + Math.sin(time * 2 + child.userData.offset) * 0.15;
        }
      });
      
      const originalPos = card.userData.originalPosition;
      card.position.x = originalPos.x + Math.sin(time * 0.25 + index * 0.5) * 0.2;
      card.position.y = originalPos.y + Math.cos(time * 0.2 + index * 0.3) * 0.15;
    });
    
    const scrollY = window.scrollY;
    this.camera.position.y = -scrollY * 0.003;
    this.camera.lookAt(0, this.camera.position.y, 0);
    
    this.renderer.render(this.scene, this.camera);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const fishAnimation = new FishAnimation();
  
  const skillCards3D = new FloatingCards3D(
    'skills-canvas',
    [
      { title: 'Atención de Usuarios', color: 0x3b82f6 },
      { title: 'Mesa de Ayuda N2', color: 0x8b5cf6 },
      { title: 'SQL', color: 0xec4899 },
      { title: 'PostgreSQL', color: 0x10b981 },
      { title: 'Oracle', color: 0xf59e0b },
      { title: 'MySQL', color: 0x06b6d4 },
      { title: 'Pandas', color: 0x6366f1 },
      { title: 'JSON', color: 0x84cc16 },
      { title: 'Windows Server', color: 0x3b82f6 },
      { title: 'Active Directory', color: 0x8b5cf6 },
      { title: 'Firewall Fortinet', color: 0xec4899 },
      { title: 'NAS QNAP', color: 0x10b981 },
      { title: 'Redes', color: 0xf59e0b },
      { title: 'GLPI', color: 0x06b6d4 },
      { title: 'QGIS', color: 0x6366f1 }
    ],
    { columns: 5, spacing: 4.5, cardWidth: 4, cardHeight: 2 }
  );
  
  const certCards3D = new FloatingCards3D(
    'certifications-canvas',
    [
      { title: 'Data Engineering', color: 0x3b82f6 },
      { title: 'Cybersecurity', color: 0xec4899 },
      { title: 'Python', color: 0xf59e0b },
      { title: 'SQL PostgreSQL', color: 0x10b981 },
      { title: 'Pandas', color: 0x8b5cf6 }
    ],
    { columns: 3, spacing: 6, cardWidth: 6, cardHeight: 2.5 }
  );
  
  const educationCards3D = new FloatingCards3D(
    'education-canvas',
    [
      { title: 'Especialización TI', color: 0x3b82f6 },
      { title: 'Ingeniero Sistemas', color: 0x8b5cf6 },
      { title: 'Diplomado', color: 0xec4899 },
      { title: 'Tecnólogo', color: 0x10b981 },
      { title: 'Técnico', color: 0xf59e0b }
    ],
    { columns: 3, spacing: 6, cardWidth: 6, cardHeight: 2.5 }
  );
});
