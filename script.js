
import * as THREE from "three";

const canvas = document.querySelector("#scene");

if (canvas) {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene.add(new THREE.AmbientLight(0xffffff, 1.8));

  const goldLight = new THREE.PointLight(0xffd995, 65);
  goldLight.position.set(3, 4, 5);
  scene.add(goldLight);

  const frontLight = new THREE.PointLight(0xffffff, 35);
  frontLight.position.set(-3, 2, 5);
  scene.add(frontLight);

  const bottle = new THREE.Group();
  scene.add(bottle);

  // Rounded luxury glass bottle
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 2.5, 0.85, 8, 8, 8),
    new THREE.MeshPhysicalMaterial({
      color: 0xf4d9aa,
      metalness: 0.08,
      roughness: 0.12,
      transmission: 0.18,
      thickness: 1.2,
      clearcoat: 1,
      clearcoatRoughness: 0.08
    })
  );
  body.position.y = -0.35;
  bottle.add(body);

  // Amber perfume inside
  const perfume = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 1.35, 0.68),
    new THREE.MeshPhysicalMaterial({
      color: 0xc58b39,
      metalness: 0.25,
      roughness: 0.2,
      clearcoat: 1
    })
  );
  perfume.position.set(0, -0.9, 0);
  bottle.add(perfume);

  // Gold neck
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.38, 0.35, 64),
    new THREE.MeshStandardMaterial({
      color: 0xc49a54,
      metalness: 0.9,
      roughness: 0.16
    })
  );
  neck.position.y = 1.1;
  bottle.add(neck);

  // Elegant gold cap
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.46, 0.78, 64),
    new THREE.MeshPhysicalMaterial({
      color: 0xd9b66e,
      metalness: 0.95,
      roughness: 0.12,
      clearcoat: 1
    })
  );
  cap.position.y = 1.65;
  bottle.add(cap);

  // Cap rim
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.44, 0.44, 0.07, 64),
    new THREE.MeshStandardMaterial({
      color: 0xf1d69a,
      metalness: 0.95
    })
  );
  rim.position.y = 1.28;
  bottle.add(rim);

  // Front label
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(1.25, 0.8),
    new THREE.MeshStandardMaterial({
      color: 0xf5e8d0,
      roughness: 0.7
    })
  );
  label.position.set(0, -0.35, 0.433);
  bottle.add(label);

  // Label gold frame
  const frame = new THREE.Mesh(
    new THREE.PlaneGeometry(1.34, 0.89),
    new THREE.MeshBasicMaterial({ color: 0xc49a54 })
  );
  frame.position.set(0, -0.35, 0.43);
  bottle.add(frame);

  label.position.z = 0.438;

  // Floating gold particles
  const count = 120;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 7;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      color: 0xe9c77e,
      size: 0.035,
      transparent: true,
      opacity: 0.8
    })
  );

  scene.add(particles);

  function resizeScene() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  const observer = new ResizeObserver(resizeScene);
  observer.observe(canvas);
  resizeScene();

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    bottle.rotation.y = Math.sin(time * 0.5) * 0.35;
    bottle.position.y = Math.sin(time * 0.8) * 0.12;

    particles.rotation.y = time * 0.025;

    renderer.render(scene, camera);
  }

  animate();
}
