import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));

function makeAvatar(profile) {
  const group = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: profile.skinTone, roughness: 0.72 });
  const hair = new THREE.MeshStandardMaterial({ color: profile.hairColor, roughness: 0.48 });
  const highlight = new THREE.MeshStandardMaterial({ color: profile.highlightColor, roughness: 0.45 });
  const outfit = new THREE.MeshStandardMaterial({ color: profile.color, roughness: 0.58 });
  const pants = new THREE.MeshStandardMaterial({ color: profile.bottom === 'shorts' ? '#738bd0' : '#405578', roughness: 0.65 });
  const dark = new THREE.MeshStandardMaterial({ color: '#362d3d', roughness: 0.5 });
  const white = new THREE.MeshStandardMaterial({ color: '#fffaf4', roughness: 0.4 });
  const gold = new THREE.MeshStandardMaterial({ color: '#f4c767', roughness: 0.34, metalness: 0.26 });
  const pink = new THREE.MeshStandardMaterial({ color: '#e98996', roughness: 0.52 });
  const bodyWidth = profile.bodyType === 'slim' ? 0.83 : profile.bodyType === 'soft' ? 1.16 : 1;

  const mesh = (geometry, material, position, scale = [1, 1, 1], parent = group) => {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(...position);
    object.scale.set(...scale);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  };
  const sphere = (material, position, scale, parent) => mesh(new THREE.SphereGeometry(1, 24, 18), material, position, scale, parent);
  const capsule = (material, position, radius, length, parent = group) => mesh(new THREE.CapsuleGeometry(radius, length, 5, 12), material, position, [1, 1, 1], parent);
  const tube = (points, material, radius = 0.012, parent = group) => {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
    return mesh(new THREE.TubeGeometry(curve, 18, radius, 6, false), material, [0, 0, 0], [1, 1, 1], parent);
  };

  const feet = profile.shoes === 'sandals' ? '#d9a36f' : profile.color;
  const shoeMaterial = new THREE.MeshStandardMaterial({ color: feet, roughness: 0.65 });
  const legLength = profile.height === 'tall' ? 0.58 : profile.height === 'short' ? 0.43 : 0.5;
  const legY = 0.48;
  const trouserColor = profile.bottom === 'dress' ? profile.color : '#49617f';
  const legMaterial = profile.bottom === 'shorts' ? skin : new THREE.MeshStandardMaterial({ color: trouserColor, roughness: 0.65 });
  const legs = [];

  for (const side of [-1, 1]) {
    const leg = capsule(legMaterial, [side * 0.12, legY, 0], 0.092, legLength, group);
    leg.scale.x = 0.94;
    legs.push(leg);
    if (profile.shoes === 'sandals') {
      sphere(skin, [side * 0.13, 0.11, 0.065], [0.12, 0.055, 0.19]);
      for (const strapZ of [0.015, 0.12]) mesh(new THREE.BoxGeometry(0.17, 0.025, 0.035), shoeMaterial, [side * 0.13, 0.145, strapZ]);
    } else if (profile.shoes === 'boots') {
      const boot = capsule(shoeMaterial, [side * 0.13, 0.19, 0.035], 0.1, 0.19);
      boot.rotation.x = Math.PI / 2;
      mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.19, 16), shoeMaterial, [side * 0.13, 0.25, 0]);
    } else {
      sphere(shoeMaterial, [side * 0.13, 0.12, 0.065], [0.14, 0.085, 0.22]);
      mesh(new THREE.BoxGeometry(0.24, 0.035, 0.32), white, [side * 0.13, 0.07, 0.07]);
    }
  }

  if (profile.bottom === 'skirt' || profile.bottom === 'dress') {
    const skirt = mesh(new THREE.CylinderGeometry(0.16 * bodyWidth, 0.29 * bodyWidth, 0.36, 24), outfit, [0, 0.72, 0]);
    skirt.receiveShadow = true;
  } else if (profile.bottom === 'shorts') {
    for (const side of [-1, 1]) capsule(pants, [side * 0.12, 0.67, 0], 0.105, 0.14);
  }

  const torsoRadius = 0.225 * bodyWidth;
  const torso = capsule(outfit, [0, 1.29, 0], torsoRadius, 0.42, group);
  torso.scale.z = 0.84;
  const neck = capsule(skin, [0, 1.62, 0], 0.105, 0.05);
  neck.castShadow = true;

  if (profile.outfit === 'chaqueta' || profile.outfit === 'bata') {
    for (const side of [-1, 1]) {
      const lapel = mesh(new THREE.BoxGeometry(0.07, 0.34, 0.035), white, [side * 0.08, 1.33, 0.19]);
      lapel.rotation.z = side * -0.16;
      lapel.material = white.clone();
      lapel.material.color.set(profile.outfit === 'bata' ? '#fffdf8' : '#f5f0ff');
    }
  }

  if (profile.pattern !== 'plain') {
    const detailMaterial = new THREE.MeshStandardMaterial({ color: profile.highlightColor, roughness: 0.5 });
    if (profile.pattern === 'stripes') {
      for (const x of [-0.09, 0, 0.09]) {
        const stripe = mesh(new THREE.BoxGeometry(0.022, 0.25, 0.016), detailMaterial, [x, 1.3, torsoRadius * 0.85]);
        stripe.rotation.z = -0.12;
      }
    } else if (profile.pattern === 'dots') {
      for (const [x, y] of [[-0.1, 1.36], [0.04, 1.4], [0.11, 1.29], [-0.02, 1.25]]) sphere(detailMaterial, [x, y, torsoRadius * 0.88], [0.025, 0.025, 0.012]);
    } else {
      for (const [x, y] of [[-0.08, 1.36], [0.07, 1.27]]) {
        mesh(new THREE.IcosahedronGeometry(0.04, 0), detailMaterial, [x, y, torsoRadius * 0.88], [1, 1, 0.4]);
      }
    }
  }

  if (profile.outfit === 'sudadera') {
    const hood = mesh(new THREE.TorusGeometry(0.125, 0.025, 8, 24, Math.PI), white, [0, 1.57, -0.015]);
    hood.rotation.z = Math.PI;
    for (const side of [-1, 1]) tube([[side * 0.045, 1.42, 0.2], [side * 0.045, 1.27, 0.208]], white, 0.006);
  }

  const armPivots = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.27 * bodyWidth, 1.46, 0);
    group.add(pivot);
    const sleeveMaterial = profile.outfit === 'camiseta' ? skin : outfit;
    const arm = capsule(sleeveMaterial, [side * 0.045, -0.18, 0], 0.09, 0.27, pivot);
    arm.rotation.z = side * -0.11;
    sphere(skin, [side * 0.055, -0.38, 0.01], [0.078, 0.082, 0.08], pivot);
    armPivots.push(pivot);
  }

  const faceScale = profile.faceShape === 'round' ? [0.335, 0.32, 0.31] : profile.faceShape === 'soft' ? [0.30, 0.34, 0.3] : [0.29, 0.36, 0.3];
  sphere(skin, [0, 1.98, 0], faceScale);
  const frontZ = faceScale[2] * 0.93;
  const activeMakeup = profile.makeup !== 'none' ? profile.makeup : profile.character === '🥰' ? 'blush' : 'none';
  const eyeY = 2.015;
  const eyeWidth = profile.eyeStyle === 'almond' ? 0.09 : 0.073;
  const eyeHeight = profile.eyeStyle === 'happy' ? 0.026 : 0.085;
  const eyePositions = [-0.11, 0.11];

  for (const x of eyePositions) {
    const eyebrowY = 2.115;
    if (profile.eyeStyle === 'happy') {
      tube([[x - 0.045, eyeY, frontZ + 0.015], [x, eyeY + 0.025, frontZ + 0.028], [x + 0.045, eyeY, frontZ + 0.015]], dark, 0.012);
    } else {
      sphere(white, [x, eyeY, frontZ + 0.012], [eyeWidth, eyeHeight, 0.027]);
      const pupil = profile.eyeStyle === 'star' ? new THREE.IcosahedronGeometry(0.03, 0) : new THREE.SphereGeometry(1, 16, 12);
      mesh(pupil, dark, [x, eyeY - 0.003, frontZ + 0.036], profile.eyeStyle === 'star' ? [1, 1, 0.45] : [0.031, 0.042, 0.024]);
      sphere(white, [x - 0.008, eyeY + 0.012, frontZ + 0.056], [0.01, 0.012, 0.008]);
    }
    const brow = capsule(dark, [x, eyebrowY, frontZ], profile.eyebrowStyle === 'bold' ? 0.018 : 0.012, 0.065);
    brow.rotation.z = x < 0 ? 0.13 : -0.13;
    if (profile.eyebrowStyle === 'arched') brow.position.y += 0.012;
  }

  const noseScale = profile.noseStyle === 'round' ? [0.047, 0.052, 0.045] : profile.noseStyle === 'button' ? [0.039, 0.038, 0.035] : [0.026, 0.04, 0.025];
  sphere(skin, [0, 1.94, frontZ + 0.027], noseScale);
  const mouthColor = new THREE.MeshStandardMaterial({ color: activeMakeup === 'blush' ? '#9c4e60' : '#713e4b', roughness: 0.6 });
  if (profile.mouthStyle === 'laugh') {
    sphere(mouthColor, [0, 1.84, frontZ + 0.026], [0.064, 0.042, 0.022]);
    sphere(pink, [0, 1.822, frontZ + 0.044], [0.033, 0.012, 0.009]);
  } else if (profile.mouthStyle === 'calm') {
    tube([[-0.052, 1.85, frontZ + 0.025], [0, 1.845, frontZ + 0.032], [0.052, 1.85, frontZ + 0.025]], mouthColor, 0.009);
  } else {
    tube([[-0.06, 1.865, frontZ + 0.025], [0, profile.mouthStyle === 'playful' ? 1.835 : 1.835, frontZ + 0.04], [0.06, 1.865, frontZ + 0.025]], mouthColor, 0.012);
  }

  if (profile.freckles !== 'none') {
    const count = profile.freckles === 'many' ? 5 : 3;
    const freckle = new THREE.MeshStandardMaterial({ color: '#a66f53', roughness: 0.9 });
    for (const side of [-1, 1]) {
      for (let index = 0; index < count; index += 1) {
        sphere(freckle, [side * (0.075 + (index % 2) * 0.025), 1.91 - Math.floor(index / 2) * 0.024, frontZ + 0.02], [0.008, 0.008, 0.006]);
      }
    }
  }

  if (activeMakeup === 'blush' || activeMakeup === 'sparkle') {
    for (const side of [-1, 1]) sphere(pink, [side * 0.19, 1.91, frontZ - 0.005], [0.045, 0.025, 0.008]);
  }

  const cap = mesh(new THREE.SphereGeometry(1, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.64), hair, [0, 2.04, -0.025], [0.315, 0.3, 0.32]);
  cap.castShadow = true;
  const hairLocks = [];
  if (profile.hairStyle === 'long' || profile.hairStyle === 'straight' || profile.hairStyle === 'curly') {
    for (const side of [-1, 1]) {
      const lock = capsule(hair, [side * 0.255, 1.83, -0.01], 0.08, profile.hairStyle === 'long' ? 0.34 : 0.22);
      lock.rotation.z = side * -0.06;
      hairLocks.push(lock);
    }
  }
  if (profile.hairStyle === 'curly') {
    for (let index = 0; index < 7; index += 1) {
      const angle = (index / 6) * Math.PI;
      sphere(hair, [Math.cos(angle) * 0.25, 2.18 + Math.sin(angle) * 0.07, 0.05], [0.105, 0.105, 0.1]);
    }
  }
  if (profile.hairStyle === 'bun') sphere(hair, [0.03, 2.31, -0.19], [0.14, 0.13, 0.13]);
  if (profile.highlightColor !== '#302838') {
    const streak = capsule(highlight, [-0.18, 1.99, 0.205], 0.018, 0.13);
    streak.rotation.z = -0.25;
  }

  const glassesStyle = profile.glasses !== 'none' ? profile.glasses : profile.character === '😎' ? 'sun' : profile.character === '🤓' ? 'round' : 'none';
  if (glassesStyle !== 'none') {
    const frame = new THREE.MeshStandardMaterial({ color: glassesStyle === 'sun' ? '#453858' : '#604969', roughness: 0.42, metalness: 0.12 });
    for (const x of eyePositions) {
      const ring = mesh(new THREE.TorusGeometry(glassesStyle === 'square' ? 0.07 : 0.062, 0.012, 8, 20), frame, [x, eyeY, frontZ + 0.07]);
      ring.scale.y = glassesStyle === 'square' ? 0.88 : 1.08;
    }
    tube([[-0.055, eyeY, frontZ + 0.07], [0, eyeY + 0.008, frontZ + 0.075], [0.055, eyeY, frontZ + 0.07]], frame, 0.01);
  }

  if (profile.hat !== 'none') {
    const hatMaterial = new THREE.MeshStandardMaterial({ color: profile.color, roughness: 0.55 });
    mesh(new THREE.CylinderGeometry(0.23, 0.27, 0.12, 24), hatMaterial, [0, 2.3, -0.005]);
    if (profile.hat === 'beanie') sphere(hatMaterial, [0, 2.35, 0], [0.21, 0.13, 0.22]);
    if (profile.hat === 'hat') mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.025, 28), hatMaterial, [0, 2.27, 0]);
    if (profile.hat === 'cap') mesh(new THREE.BoxGeometry(0.28, 0.035, 0.16), hatMaterial, [0, 2.27, 0.2]);
  }

  if (profile.earrings !== 'none') {
    for (const side of [-1, 1]) {
      if (profile.earrings === 'hoops') {
        const hoop = mesh(new THREE.TorusGeometry(0.035, 0.007, 6, 14), gold, [side * 0.305, 1.88, 0.015]);
      } else sphere(gold, [side * 0.3, 1.9, 0.025], [0.024, 0.024, 0.02]);
    }
  }

  if (profile.necklace !== 'none') {
    const chain = mesh(new THREE.TorusGeometry(0.13, 0.009, 6, 24), gold, [0, 1.61, 0.045]);
    chain.rotation.x = Math.PI / 2;
    sphere(profile.necklace === 'heart' ? pink : gold, [0, 1.48, 0.19], [0.033, 0.04, 0.022]);
  }

  if (profile.backpack === 'backpack') {
    const pack = mesh(new THREE.BoxGeometry(0.35, 0.4, 0.16), new THREE.MeshStandardMaterial({ color: '#f1a66c', roughness: 0.72 }), [0, 1.17, -0.22]);
    pack.castShadow = true;
    for (const side of [-1, 1]) {
      const strap = mesh(new THREE.BoxGeometry(0.035, 0.32, 0.025), gold, [side * 0.18, 1.31, 0.03]);
    }
  }

  if (profile.headphones === 'headphones') {
    const arc = mesh(new THREE.TorusGeometry(0.28, 0.025, 8, 24, Math.PI), dark, [0, 2.03, -0.025]);
    arc.rotation.z = Math.PI;
    for (const side of [-1, 1]) sphere(dark, [side * 0.3, 1.98, 0.02], [0.065, 0.1, 0.075]);
  }

  if (profile.wings === 'wings') {
    for (const side of [-1, 1]) {
      const wing = mesh(new THREE.SphereGeometry(1, 20, 14), white, [side * 0.37, 1.48, -0.18], [0.2, 0.3, 0.1]);
      wing.rotation.z = side * -0.5;
      wing.material = white.clone();
      wing.material.color.set(side < 0 ? '#d7eaff' : '#f9e3f7');
    }
  }

  if (profile.special === 'halo') {
    const halo = mesh(new THREE.TorusGeometry(0.19, 0.018, 8, 32), gold, [0, 2.46, 0]);
    halo.rotation.x = Math.PI / 2;
  } else if (profile.special === 'star') {
    const star = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 0), gold);
    star.position.set(0.34, 2.23, 0.03);
    star.castShadow = true;
    group.add(star);
  }

  const heightScale = profile.height === 'short' ? 0.88 : profile.height === 'tall' ? 1.12 : 1;
  group.scale.y = heightScale;
  group.userData.rig = { armPivots, legs, hairLocks };
  return group;
}

function disposeTree(root) {
  root.traverse((object) => {
    object.geometry?.dispose();
    if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
    else object.material?.dispose();
  });
}

const environments = {
  studio: { background: '#e9e9ff', floor: '#d9d8f6', light: '#fff8ef' },
  sunset: { background: '#ffe1d3', floor: '#f6c6b7', light: '#fff0d4' },
  forest: { background: '#d8efe2', floor: '#bfdfce', light: '#f2ffe9' },
  space: { background: '#282749', floor: '#39345f', light: '#d7d0ff' },
};

export function Avatar3D({ profile, pose = 'idle', sceneRef }) {
  const mountRef = useRef(null);
  const [sceneError, setSceneError] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
    } catch {
      setSceneError(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.className = 'avatar-canvas';
    renderer.domElement.setAttribute('aria-label', 'Personaje 3D. Arrastra para girar y usa la rueda para acercar.');
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 50);
    camera.position.set(0, 1.28, 4.65);
    camera.lookAt(0, 1.34, 0);
    const hemisphere = new THREE.HemisphereLight('#fff8ed', '#7773a2', 2.1);
    scene.add(hemisphere);
    const keyLight = new THREE.DirectionalLight('#fff4e8', 3.2);
    keyLight.position.set(-3, 5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(512, 512);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight('#c4b8ff', 2.1);
    rimLight.position.set(3, 2.6, -2);
    scene.add(rimLight);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(4, 48), new THREE.MeshStandardMaterial({ color: '#d9d8f6', roughness: 0.82 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    floor.receiveShadow = true;
    scene.add(floor);
    const stage = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.018, 8, 48), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.48, metalness: 0.1 }));
    stage.rotation.x = Math.PI / 2;
    stage.position.y = 0.01;
    stage.scale.set(1, 0.57, 1);
    scene.add(stage);
    const root = new THREE.Group();
    scene.add(root);

    let raf = 0;
    let dragging = false;
    let previousPointer = { x: 0, y: 0 };
    const onPointerDown = (event) => {
      dragging = true;
      previousPointer = { x: event.clientX, y: event.clientY };
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event) => {
      if (!dragging) return;
      const deltaX = event.clientX - previousPointer.x;
      const deltaY = event.clientY - previousPointer.y;
      root.rotation.y += deltaX * 0.012;
      root.rotation.x = clamp(root.rotation.x + deltaY * 0.006, -0.16, 0.16);
      previousPointer = { x: event.clientX, y: event.clientY };
    };
    const onPointerUp = () => { dragging = false; };
    const onWheel = (event) => {
      event.preventDefault();
      camera.position.z = clamp(camera.position.z + Math.sign(event.deltaY) * 0.28, 3.2, 6.4);
      camera.lookAt(0, 1.34, 0);
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    const resize = () => {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    sceneRef.current = {
      renderer,
      camera,
      scene,
      root,
      pose,
      zoom: (direction) => {
        camera.position.z = clamp(camera.position.z + direction, 3.2, 6.4);
        camera.lookAt(0, 1.34, 0);
      },
      resetRotation: () => { root.rotation.set(0, 0, 0); },
    };

    const draw = (time) => {
      const rig = root.children.find((child) => child.userData.rig)?.userData.rig;
      const currentPose = sceneRef.current?.pose || 'idle';
      root.position.y = Math.sin(time * 0.0017) * 0.026;
      if (rig) {
        const wave = Math.sin(time * 0.006) * 0.38;
        rig.armPivots[0].rotation.z = currentPose === 'wave' ? 0.18 + wave : currentPose === 'dance' ? Math.sin(time * 0.007) * 0.62 : currentPose === 'walk' ? Math.sin(time * 0.008) * 0.32 : 0.03;
        rig.armPivots[1].rotation.z = currentPose === 'wave' ? -0.12 : currentPose === 'dance' ? -Math.sin(time * 0.007) * 0.62 : currentPose === 'walk' ? -Math.sin(time * 0.008) * 0.32 : -0.03;
        rig.armPivots[0].rotation.x = currentPose === 'wave' ? -0.75 + wave * 0.3 : 0;
        if (rig.legs.length === 2) {
          rig.legs[0].rotation.z = currentPose === 'walk' ? Math.sin(time * 0.008) * 0.28 : currentPose === 'dance' ? Math.sin(time * 0.007) * 0.13 : 0;
          rig.legs[1].rotation.z = currentPose === 'walk' ? -Math.sin(time * 0.008) * 0.28 : currentPose === 'dance' ? -Math.sin(time * 0.007) * 0.13 : 0;
        }
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    setSceneError(false);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('wheel', onWheel);
      sceneRef.current = null;
      disposeTree(scene);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [sceneRef]);

  useEffect(() => {
    const api = sceneRef.current;
    if (!api) return;
    const avatar = makeAvatar(profile);
    const previousAvatar = api.root.children[0];
    api.root.clear();
    if (previousAvatar) disposeTree(previousAvatar);
    api.root.add(avatar);
    const environment = environments[profile.environment] || environments.studio;
    api.scene.background = new THREE.Color(environment.background);
    api.scene.children.find((child) => child.geometry?.type === 'CircleGeometry')?.material.color.set(environment.floor);
    api.scene.children.find((child) => child.isHemisphereLight)?.color.set(environment.light);
  }, [profile, sceneRef]);

  useEffect(() => {
    if (sceneRef.current) sceneRef.current.pose = pose;
  }, [pose, sceneRef]);

  return <div className={`avatar-scene ${sceneError ? 'avatar-scene-error' : ''}`} ref={mountRef}>
    {sceneError && <div className="avatar-scene-fallback"><span>🌟</span><strong>Tu personaje te espera</strong><small>Este navegador no pudo iniciar el visor 3D.</small></div>}
  </div>;
}