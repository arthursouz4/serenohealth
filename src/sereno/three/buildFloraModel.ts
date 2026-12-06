import * as THREE from 'three';

export interface FloraRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  earLeftPivot: THREE.Group;
  earRightPivot: THREE.Group;
  armLeftPivot: THREE.Group;
  armRightPivot: THREE.Group;
  tulipPivot: THREE.Group;
  tulipBloom: THREE.Group;
  eyeLeftGroup: THREE.Group;
  eyeRightGroup: THREE.Group;
  footLeft: THREE.Group;
  footRight: THREE.Group;
  tail: THREE.Mesh;
  mouthGroup: THREE.Group;
  shadowDiscMat: THREE.MeshBasicMaterial;
  shadowDisc: THREE.Mesh;
  dispose: () => void;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 5, 64, 64, 64);
    grad.addColorStop(0, 'rgba(30, 58, 95, 0.25)');
    grad.addColorStop(0.5, 'rgba(43, 97, 147, 0.11)');
    grad.addColorStop(1, 'rgba(43, 97, 147, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createFurBumpTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const image = ctx.createImageData(size, size);
    let seed = 731;
    for (let i = 0; i < image.data.length; i += 4) {
      seed = (seed * 16807) % 2147483647;
      const value = 116 + (seed % 28);
      image.data[i] = value;
      image.data[i + 1] = value;
      image.data[i + 2] = value;
      image.data[i + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(5, 5);
  return texture;
}

function createPetalGeometry(): THREE.BufferGeometry {
  const rows = 14;
  const columns = 8;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let row = 0; row <= rows; row += 1) {
    const v = row / rows;
    const width = 0.105 * Math.sin(Math.PI * Math.pow(v, 0.82)) * (0.82 + v * 0.18);
    for (let column = 0; column <= columns; column += 1) {
      const u = column / columns;
      const side = u * 2 - 1;
      const x = side * width;
      const y = v * 0.31;
      const z =
        0.055 * Math.sin(v * Math.PI * 0.72) +
        0.025 * (1 - side * side) * Math.sin(v * Math.PI);
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const a = row * (columns + 1) + column;
      const b = a + columns + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function buildFloraModel(): FloraRig {
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const root = new THREE.Group();
  const furBump = track(createFurBumpTexture());
  const furMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#FBF8F3',
      roughness: 0.76,
      metalness: 0,
      sheen: 0.72,
      sheenRoughness: 0.72,
      sheenColor: new THREE.Color('#FFFFFF'),
      bumpMap: furBump,
      bumpScale: 0.009,
    })
  );
  const warmFurMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#F2E8DE',
      roughness: 0.82,
      sheen: 0.4,
      sheenColor: new THREE.Color('#FFFFFF'),
      bumpMap: furBump,
      bumpScale: 0.006,
    })
  );
  const innerEarMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#F3CBD3',
      roughness: 0.8,
      sheen: 0.35,
      sheenColor: new THREE.Color('#FFF4F6'),
    })
  );
  const cheekMat = track(
    new THREE.MeshStandardMaterial({
      color: '#F5A9BA',
      roughness: 0.9,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    })
  );
  const ribbonMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#82B9E8',
      roughness: 0.36,
      clearcoat: 0.28,
      clearcoatRoughness: 0.38,
      sheen: 0.4,
      sheenColor: new THREE.Color('#DCEEFF'),
    })
  );
  const eyeMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#2B2326',
      roughness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    })
  );
  const catchlightMat = track(new THREE.MeshBasicMaterial({ color: '#FFFFFF' }));
  const noseMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#DF8FA6',
      roughness: 0.42,
      clearcoat: 0.24,
    })
  );
  const detailMat = track(
    new THREE.MeshStandardMaterial({ color: '#70565A', roughness: 0.8 })
  );
  const whiskerMat = track(
    new THREE.MeshBasicMaterial({
      color: '#9C8984',
      transparent: true,
      opacity: 0.58,
    })
  );
  const stemMat = track(
    new THREE.MeshStandardMaterial({ color: '#548D6A', roughness: 0.7 })
  );
  const leafMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#76AE88',
      roughness: 0.62,
      sheen: 0.25,
      sheenColor: new THREE.Color('#D7EDDA'),
      side: THREE.DoubleSide,
    })
  );
  const petalMat = track(
    new THREE.MeshPhysicalMaterial({
      color: '#FFFEFC',
      roughness: 0.4,
      sheen: 0.62,
      sheenRoughness: 0.48,
      sheenColor: new THREE.Color('#FFFFFF'),
      clearcoat: 0.12,
      side: THREE.DoubleSide,
    })
  );

  const addMesh = (
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    position: [number, number, number],
    scale: [number, number, number] = [1, 1, 1]
  ) => {
    track(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const addTube = (
    parent: THREE.Object3D,
    points: THREE.Vector3[],
    radius: number,
    material: THREE.Material,
    segments = 16
  ) => {
    const curve = new THREE.CatmullRomCurve3(points);
    return addMesh(
      parent,
      new THREE.TubeGeometry(curve, segments, radius, 7, false),
      material,
      [0, 0, 0]
    );
  };

  const addCapsuleBetween = (
    parent: THREE.Object3D,
    start: THREE.Vector3,
    end: THREE.Vector3,
    radius: number,
    material: THREE.Material
  ) => {
    const direction = end.clone().sub(start);
    const length = direction.length();
    const mesh = addMesh(
      parent,
      new THREE.CapsuleGeometry(radius, Math.max(0.015, length - radius * 2), 7, 14),
      material,
      [0, 0, 0]
    );
    mesh.position.copy(start).add(end).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize()
    );
    return mesh;
  };

  const shadowTex = track(createSoftShadowTexture());
  const shadowDiscMat = track(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
    })
  );
  const shadowDisc = addMesh(
    root,
    new THREE.PlaneGeometry(1.8, 1.8),
    shadowDiscMat,
    [0, 0.012, 0.05]
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.castShadow = false;
  shadowDisc.receiveShadow = false;

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // A seated rabbit silhouette: pear-shaped torso, round haunches and long feet.
  addMesh(
    bodyGroup,
    new THREE.SphereGeometry(0.48, 36, 28),
    furMat,
    [0, 0.65, 0],
    [0.9, 1.18, 0.83]
  );
  addMesh(
    bodyGroup,
    new THREE.SphereGeometry(0.34, 28, 20),
    warmFurMat,
    [0, 0.64, 0.345],
    [0.74, 1.04, 0.2]
  );
  addMesh(
    bodyGroup,
    new THREE.SphereGeometry(0.29, 28, 20),
    furMat,
    [-0.31, 0.34, -0.03],
    [0.94, 1.04, 1.06]
  );
  addMesh(
    bodyGroup,
    new THREE.SphereGeometry(0.29, 28, 20),
    furMat,
    [0.31, 0.34, -0.03],
    [0.94, 1.04, 1.06]
  );
  const tail = addMesh(
    bodyGroup,
    new THREE.SphereGeometry(0.18, 24, 18),
    furMat,
    [0, 0.39, -0.42],
    [1, 1, 0.9]
  );

  const makeFoot = (side: -1 | 1) => {
    const foot = new THREE.Group();
    foot.position.set(side * 0.265, 0.13, 0.3);
    foot.rotation.y = side * -0.09;
    bodyGroup.add(foot);
    addMesh(
      foot,
      new THREE.SphereGeometry(0.18, 26, 18),
      furMat,
      [0, 0, 0.08],
      [0.9, 0.57, 1.62]
    );
    for (const offset of [-0.055, 0.055]) {
      addTube(
        foot,
        [
          new THREE.Vector3(offset, 0.075, 0.19),
          new THREE.Vector3(offset * 0.92, 0.086, 0.25),
          new THREE.Vector3(offset * 0.82, 0.065, 0.3),
        ],
        0.006,
        warmFurMat,
        8
      );
    }
    return foot;
  };
  const footLeft = makeFoot(-1);
  const footRight = makeFoot(1);

  const collar = addMesh(
    bodyGroup,
    new THREE.TorusGeometry(0.355, 0.035, 12, 40),
    ribbonMat,
    [0, 1.015, 0.015]
  );
  collar.rotation.x = Math.PI / 2;
  const bowGroup = new THREE.Group();
  bowGroup.position.set(0, 1.01, 0.385);
  bodyGroup.add(bowGroup);
  addMesh(
    bowGroup,
    new THREE.SphereGeometry(0.095, 20, 14),
    ribbonMat,
    [-0.085, 0, 0],
    [1.22, 0.7, 0.42]
  ).rotation.z = 0.2;
  addMesh(
    bowGroup,
    new THREE.SphereGeometry(0.095, 20, 14),
    ribbonMat,
    [0.085, 0, 0],
    [1.22, 0.7, 0.42]
  ).rotation.z = -0.2;
  addMesh(
    bowGroup,
    new THREE.SphereGeometry(0.045, 18, 12),
    ribbonMat,
    [0, 0, 0.025],
    [0.9, 0.9, 0.65]
  );

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.43, 0.025);
  bodyGroup.add(headGroup);
  addMesh(
    headGroup,
    new THREE.SphereGeometry(0.54, 40, 30),
    furMat,
    [0, 0, 0],
    [1.04, 0.94, 0.95]
  );

  // Long upright ears with inset velvet-pink centers.
  const earLeftPivot = new THREE.Group();
  earLeftPivot.position.set(-0.225, 0.36, -0.035);
  headGroup.add(earLeftPivot);
  addMesh(
    earLeftPivot,
    new THREE.CapsuleGeometry(0.137, 0.58, 10, 22),
    furMat,
    [-0.018, 0.36, 0],
    [1, 1, 0.58]
  );
  addMesh(
    earLeftPivot,
    new THREE.CapsuleGeometry(0.077, 0.46, 8, 18),
    innerEarMat,
    [-0.018, 0.365, 0.073],
    [0.94, 0.96, 0.3]
  );

  const earRightPivot = new THREE.Group();
  earRightPivot.position.set(0.225, 0.36, -0.035);
  headGroup.add(earRightPivot);
  addMesh(
    earRightPivot,
    new THREE.CapsuleGeometry(0.137, 0.58, 10, 22),
    furMat,
    [0.018, 0.36, 0],
    [1, 1, 0.58]
  );
  addMesh(
    earRightPivot,
    new THREE.CapsuleGeometry(0.077, 0.46, 8, 18),
    innerEarMat,
    [0.018, 0.365, 0.073],
    [0.94, 0.96, 0.3]
  );

  // A small three-tuft crown softens the top of the head.
  for (const [x, y, rotation] of [
    [-0.065, 0.47, -0.28],
    [0, 0.495, 0.08],
    [0.065, 0.47, 0.28],
  ] as const) {
    const tuft = addMesh(
      headGroup,
      new THREE.SphereGeometry(0.085, 18, 12),
      furMat,
      [x, y, 0.015],
      [0.58, 1, 0.55]
    );
    tuft.rotation.z = rotation;
  }

  const eyeLeftGroup = new THREE.Group();
  eyeLeftGroup.position.set(-0.195, 0.055, 0.477);
  headGroup.add(eyeLeftGroup);
  const eyeRightGroup = new THREE.Group();
  eyeRightGroup.position.set(0.195, 0.055, 0.477);
  headGroup.add(eyeRightGroup);
  for (const eyeGroup of [eyeLeftGroup, eyeRightGroup]) {
    addMesh(
      eyeGroup,
      new THREE.SphereGeometry(0.074, 24, 18),
      eyeMat,
      [0, 0, 0],
      [0.91, 1.08, 0.64]
    );
    addMesh(
      eyeGroup,
      new THREE.SphereGeometry(0.022, 14, 10),
      catchlightMat,
      [-0.018, 0.027, 0.044]
    );
    addMesh(
      eyeGroup,
      new THREE.SphereGeometry(0.009, 10, 8),
      catchlightMat,
      [0.024, -0.018, 0.047]
    );
  }

  addMesh(
    headGroup,
    new THREE.SphereGeometry(0.09, 20, 14),
    cheekMat,
    [-0.34, -0.105, 0.41],
    [1.3, 0.68, 0.28]
  );
  addMesh(
    headGroup,
    new THREE.SphereGeometry(0.09, 20, 14),
    cheekMat,
    [0.34, -0.105, 0.41],
    [1.3, 0.68, 0.28]
  );

  // The split muzzle, heart-like nose and mouth make the face unmistakably rabbit-like.
  addMesh(
    headGroup,
    new THREE.SphereGeometry(0.145, 26, 18),
    warmFurMat,
    [-0.085, -0.12, 0.447],
    [1, 0.72, 0.68]
  );
  addMesh(
    headGroup,
    new THREE.SphereGeometry(0.145, 26, 18),
    warmFurMat,
    [0.085, -0.12, 0.447],
    [1, 0.72, 0.68]
  );

  const noseShape = new THREE.Shape();
  noseShape.moveTo(-0.055, 0.018);
  noseShape.quadraticCurveTo(0, 0.055, 0.055, 0.018);
  noseShape.quadraticCurveTo(0.045, -0.025, 0, -0.052);
  noseShape.quadraticCurveTo(-0.045, -0.025, -0.055, 0.018);
  addMesh(
    headGroup,
    new THREE.ExtrudeGeometry(noseShape, {
      depth: 0.018,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.008,
      bevelThickness: 0.006,
    }),
    noseMat,
    [0, -0.068, 0.545]
  );

  const mouthGroup = new THREE.Group();
  mouthGroup.position.set(0, -0.12, 0.552);
  headGroup.add(mouthGroup);
  addTube(
    mouthGroup,
    [new THREE.Vector3(0, 0.035, 0), new THREE.Vector3(0, -0.01, 0)],
    0.008,
    detailMat,
    5
  );
  addTube(
    mouthGroup,
    [
      new THREE.Vector3(0, -0.008, 0),
      new THREE.Vector3(-0.035, -0.04, 0),
      new THREE.Vector3(-0.075, -0.022, -0.004),
    ],
    0.008,
    detailMat,
    10
  );
  addTube(
    mouthGroup,
    [
      new THREE.Vector3(0, -0.008, 0),
      new THREE.Vector3(0.035, -0.04, 0),
      new THREE.Vector3(0.075, -0.022, -0.004),
    ],
    0.008,
    detailMat,
    10
  );

  for (const side of [-1, 1]) {
    for (let index = 0; index < 3; index += 1) {
      const y = -0.105 - index * 0.038;
      addTube(
        headGroup,
        [
          new THREE.Vector3(side * 0.22, y, 0.49),
          new THREE.Vector3(side * 0.38, y + (1 - index) * 0.018, 0.46),
          new THREE.Vector3(side * 0.51, y + (1 - index) * 0.035, 0.39),
        ],
        0.0038,
        whiskerMat,
        10
      );
    }
  }

  // Both forepaws wrap toward the stem instead of hanging at her sides.
  const armLeftPivot = new THREE.Group();
  armLeftPivot.position.set(-0.39, 0.83, 0.11);
  bodyGroup.add(armLeftPivot);
  addCapsuleBetween(
    armLeftPivot,
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.09, -0.23, 0.23),
    0.105,
    furMat
  );
  addCapsuleBetween(
    armLeftPivot,
    new THREE.Vector3(0.09, -0.23, 0.23),
    new THREE.Vector3(0.43, -0.26, 0.42),
    0.09,
    furMat
  );
  addMesh(
    armLeftPivot,
    new THREE.SphereGeometry(0.12, 22, 16),
    furMat,
    [0.45, -0.26, 0.43],
    [1.08, 0.82, 0.8]
  );

  const armRightPivot = new THREE.Group();
  armRightPivot.position.set(0.39, 0.83, 0.11);
  bodyGroup.add(armRightPivot);
  addCapsuleBetween(
    armRightPivot,
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-0.06, -0.22, 0.24),
    0.105,
    furMat
  );
  addCapsuleBetween(
    armRightPivot,
    new THREE.Vector3(-0.06, -0.22, 0.24),
    new THREE.Vector3(-0.22, -0.17, 0.43),
    0.09,
    furMat
  );
  addMesh(
    armRightPivot,
    new THREE.SphereGeometry(0.12, 22, 16),
    furMat,
    [-0.22, -0.17, 0.44],
    [0.92, 0.9, 0.8]
  );

  // A curved stem, two veined leaves and six individually cupped white petals.
  const tulipPivot = new THREE.Group();
  tulipPivot.position.set(0.17, 0.5, 0.565);
  tulipPivot.rotation.set(-0.06, 0, -0.08);
  bodyGroup.add(tulipPivot);
  addTube(
    tulipPivot,
    [
      new THREE.Vector3(0, -0.18, 0),
      new THREE.Vector3(-0.025, 0.17, 0),
      new THREE.Vector3(0.025, 0.52, 0),
      new THREE.Vector3(0, 0.79, 0),
    ],
    0.018,
    stemMat,
    24
  );

  const leafGeometry = track(createPetalGeometry());
  const leftLeaf = new THREE.Mesh(leafGeometry, leafMat);
  leftLeaf.position.set(-0.015, 0.11, 0);
  leftLeaf.scale.set(0.8, 1.4, 0.65);
  leftLeaf.rotation.set(-0.18, -0.2, 0.83);
  leftLeaf.castShadow = true;
  tulipPivot.add(leftLeaf);
  const rightLeaf = new THREE.Mesh(leafGeometry, leafMat);
  rightLeaf.position.set(0.012, 0.3, -0.005);
  rightLeaf.scale.set(0.62, 1.05, 0.55);
  rightLeaf.rotation.set(0.15, 0.25, -0.9);
  rightLeaf.castShadow = true;
  tulipPivot.add(rightLeaf);
  addTube(
    tulipPivot,
    [
      new THREE.Vector3(-0.02, 0.12, 0.012),
      new THREE.Vector3(-0.14, 0.25, 0.035),
      new THREE.Vector3(-0.27, 0.39, 0.04),
    ],
    0.004,
    stemMat,
    10
  );

  const tulipBloom = new THREE.Group();
  tulipBloom.position.set(0, 0.75, 0);
  tulipBloom.rotation.x = -0.08;
  tulipPivot.add(tulipBloom);
  for (let index = 0; index < 6; index += 1) {
    const angle = (index / 6) * Math.PI * 2;
    const holder = new THREE.Group();
    holder.rotation.y = angle;
    holder.rotation.z = index % 2 === 0 ? 0.025 : -0.025;
    tulipBloom.add(holder);
    const petal = addMesh(
      holder,
      createPetalGeometry(),
      petalMat,
      [0, index % 2 === 0 ? -0.015 : 0.005, 0.035],
      index % 2 === 0 ? [1.05, 1.04, 1] : [0.94, 0.94, 0.94]
    );
    petal.rotation.x = index % 2 === 0 ? -0.11 : 0.035;
  }

  const dispose = () => {
    disposables.forEach((disposable) => disposable.dispose());
  };

  return {
    root,
    bodyGroup,
    headGroup,
    earLeftPivot,
    earRightPivot,
    armLeftPivot,
    armRightPivot,
    tulipPivot,
    tulipBloom,
    eyeLeftGroup,
    eyeRightGroup,
    footLeft,
    footRight,
    tail,
    mouthGroup,
    shadowDiscMat,
    shadowDisc,
    dispose,
  };
}
