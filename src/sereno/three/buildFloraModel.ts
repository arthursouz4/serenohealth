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
  eyeLeftGroup: THREE.Group;
  eyeRightGroup: THREE.Group;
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
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      6,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(30, 58, 95, 0.24)');
    grad.addColorStop(0.55, 'rgba(43, 97, 147, 0.1)');
    grad.addColorStop(1, 'rgba(43, 97, 147, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildFloraModel(): FloraRig {
  const disposables: Array<{ dispose: () => void }> = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const root = new THREE.Group();

  // Minimalist Soft Matte-Porcelain & Satin Materials
  const furMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FAF7F2'),
      roughness: 0.68,
      metalness: 0.0,
      sheen: 0.55,
      sheenRoughness: 0.55,
      sheenColor: new THREE.Color('#FFFFFF'),
    })
  );

  const innerEarMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F7DCE2'),
      roughness: 0.82,
      metalness: 0.0,
    })
  );

  const cheekMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F9B4C4'),
      roughness: 0.85,
      metalness: 0.0,
      transparent: true,
      opacity: 0.72,
    })
  );

  const ribbonMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#7AB8FA'),
      roughness: 0.34,
      metalness: 0.02,
      clearcoat: 0.35,
      clearcoatRoughness: 0.3,
    })
  );

  const eyeMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#272126'),
      roughness: 0.14,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    })
  );

  const catchlightMat = track(
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#FFFFFF'),
    })
  );

  const noseMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#F29CB4'),
      roughness: 0.45,
      metalness: 0.0,
    })
  );

  const stemMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#69A886'),
      roughness: 0.55,
      metalness: 0.0,
    })
  );

  const leafMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#86C6A1'),
      roughness: 0.5,
      metalness: 0.0,
    })
  );

  const petalMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      emissive: new THREE.Color('#E0F2FE'),
      emissiveIntensity: 0.14,
      roughness: 0.25,
      metalness: 0.0,
      clearcoat: 0.55,
      clearcoatRoughness: 0.2,
      side: THREE.DoubleSide,
    })
  );

  // Subtle unboxed ground contact shadow (no bulky pedestal)
  const shadowTex = track(createSoftShadowTexture());
  const shadowDiscMat = track(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    })
  );
  const shadowDiscGeo = track(new THREE.PlaneGeometry(1.75, 1.75));
  const shadowDisc = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.01;
  root.add(shadowDisc);

  // Body Group
  const bodyGroup = new THREE.Group();
  bodyGroup.position.y = 0.06;
  root.add(bodyGroup);

  // Clean Sculpted Torso
  const torsoGeo = track(new THREE.SphereGeometry(0.52, 32, 24));
  const torso = new THREE.Mesh(torsoGeo, furMat);
  torso.scale.set(0.96, 1.06, 0.9);
  torso.position.y = 0.54;
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyGroup.add(torso);

  // Minimalist Fluffy Tail
  const tailGeo = track(new THREE.SphereGeometry(0.17, 18, 14));
  const tail = new THREE.Mesh(tailGeo, furMat);
  tail.position.set(0, 0.34, -0.46);
  tail.castShadow = true;
  bodyGroup.add(tail);

  // Minimal Rounded Feet
  const footGeo = track(new THREE.SphereGeometry(0.17, 18, 14));
  const footLeft = new THREE.Mesh(footGeo, furMat);
  footLeft.scale.set(0.9, 0.62, 1.25);
  footLeft.position.set(-0.24, 0.11, 0.24);
  footLeft.rotation.y = 0.18;
  footLeft.castShadow = true;
  bodyGroup.add(footLeft);

  const footRight = new THREE.Mesh(footGeo, furMat);
  footRight.scale.set(0.9, 0.62, 1.25);
  footRight.position.set(0.24, 0.11, 0.24);
  footRight.rotation.y = -0.18;
  footRight.castShadow = true;
  bodyGroup.add(footRight);

  // Sleek Minimal Sky-Blue Collar & Small Tie Accent
  const collarGeo = track(new THREE.TorusGeometry(0.37, 0.042, 16, 36));
  const collar = new THREE.Mesh(collarGeo, ribbonMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.98;
  collar.castShadow = true;
  bodyGroup.add(collar);

  const bowGroup = new THREE.Group();
  bowGroup.position.set(0, 0.96, 0.37);
  bodyGroup.add(bowGroup);

  const bowLoopGeo = track(new THREE.SphereGeometry(0.085, 16, 12));
  const bowLeft = new THREE.Mesh(bowLoopGeo, ribbonMat);
  bowLeft.scale.set(1.25, 0.72, 0.5);
  bowLeft.position.set(-0.085, 0, 0);
  bowLeft.rotation.z = 0.18;
  bowGroup.add(bowLeft);

  const bowRight = new THREE.Mesh(bowLoopGeo, ribbonMat);
  bowRight.scale.set(1.25, 0.72, 0.5);
  bowRight.position.set(0.085, 0, 0);
  bowRight.rotation.z = -0.18;
  bowGroup.add(bowRight);

  // Sculpted Minimalist Head
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.44, 0.03);
  bodyGroup.add(headGroup);

  const headGeo = track(new THREE.SphereGeometry(0.55, 36, 28));
  const head = new THREE.Mesh(headGeo, furMat);
  head.scale.set(1.06, 0.94, 0.96);
  head.castShadow = true;
  head.receiveShadow = true;
  headGroup.add(head);

  // Subtle Cheek Blush
  const cheekGeo = track(new THREE.SphereGeometry(0.095, 16, 12));
  const cheekLeft = new THREE.Mesh(cheekGeo, cheekMat);
  cheekLeft.scale.set(1.2, 0.72, 0.38);
  cheekLeft.position.set(-0.35, -0.09, 0.41);
  cheekLeft.rotation.y = -0.45;
  headGroup.add(cheekLeft);

  const cheekRight = new THREE.Mesh(cheekGeo, cheekMat);
  cheekRight.scale.set(1.2, 0.72, 0.38);
  cheekRight.position.set(0.35, -0.09, 0.41);
  cheekRight.rotation.y = 0.45;
  headGroup.add(cheekRight);

  // Minimalist Glossy Eyes with Crisp Catchlight
  const eyeGeo = track(new THREE.SphereGeometry(0.064, 18, 14));
  const catchGeo = track(new THREE.SphereGeometry(0.02, 12, 10));

  const eyeLeftGroup = new THREE.Group();
  eyeLeftGroup.position.set(-0.2, 0.04, 0.49);
  headGroup.add(eyeLeftGroup);
  const eyeLeft = new THREE.Mesh(eyeGeo, eyeMat);
  eyeLeft.scale.set(0.95, 1.1, 0.75);
  eyeLeftGroup.add(eyeLeft);
  const catchLeft = new THREE.Mesh(catchGeo, catchlightMat);
  catchLeft.position.set(0.02, 0.024, 0.042);
  eyeLeftGroup.add(catchLeft);

  const eyeRightGroup = new THREE.Group();
  eyeRightGroup.position.set(0.2, 0.04, 0.49);
  headGroup.add(eyeRightGroup);
  const eyeRight = new THREE.Mesh(eyeGeo, eyeMat);
  eyeRight.scale.set(0.95, 1.1, 0.75);
  eyeRightGroup.add(eyeRight);
  const catchRight = new THREE.Mesh(catchGeo, catchlightMat);
  catchRight.position.set(0.02, 0.024, 0.042);
  eyeRightGroup.add(catchRight);

  // Tiny Minimalist Nose
  const noseGeo = track(new THREE.SphereGeometry(0.046, 16, 12));
  const nose = new THREE.Mesh(noseGeo, noseMat);
  nose.scale.set(1.2, 0.82, 0.7);
  nose.position.set(0, -0.045, 0.535);
  headGroup.add(nose);

  // Clean Sculpted Ears
  const earOuterGeo = track(new THREE.CapsuleGeometry(0.135, 0.44, 10, 20));
  const earInnerGeo = track(new THREE.CapsuleGeometry(0.075, 0.32, 8, 16));

  const earLeftPivot = new THREE.Group();
  earLeftPivot.position.set(-0.36, 0.35, -0.02);
  headGroup.add(earLeftPivot);

  const earLeftOuter = new THREE.Mesh(earOuterGeo, furMat);
  earLeftOuter.scale.set(1.0, 1.0, 0.52);
  earLeftOuter.position.set(-0.06, 0.24, 0.03);
  earLeftOuter.castShadow = true;
  earLeftPivot.add(earLeftOuter);

  const earLeftInner = new THREE.Mesh(earInnerGeo, innerEarMat);
  earLeftInner.scale.set(0.95, 0.95, 0.36);
  earLeftInner.position.set(-0.06, 0.22, 0.072);
  earLeftPivot.add(earLeftInner);

  const earRightPivot = new THREE.Group();
  earRightPivot.position.set(0.36, 0.35, -0.02);
  headGroup.add(earRightPivot);

  const earRightOuter = new THREE.Mesh(earOuterGeo, furMat);
  earRightOuter.scale.set(1.0, 1.0, 0.52);
  earRightOuter.position.set(0.06, 0.24, 0.03);
  earRightOuter.castShadow = true;
  earRightPivot.add(earRightOuter);

  const earRightInner = new THREE.Mesh(earInnerGeo, innerEarMat);
  earRightInner.scale.set(0.95, 0.95, 0.36);
  earRightInner.position.set(0.06, 0.22, 0.072);
  earRightPivot.add(earRightInner);

  // Minimalist Arms
  const armGeo = track(new THREE.CapsuleGeometry(0.105, 0.22, 8, 16));

  const armLeftPivot = new THREE.Group();
  armLeftPivot.position.set(-0.44, 0.74, 0.14);
  bodyGroup.add(armLeftPivot);
  const armLeft = new THREE.Mesh(armGeo, furMat);
  armLeft.position.set(-0.05, -0.12, 0.1);
  armLeft.rotation.set(-0.42, 0, 0.32);
  armLeft.castShadow = true;
  armLeftPivot.add(armLeft);

  const armRightPivot = new THREE.Group();
  armRightPivot.position.set(0.44, 0.74, 0.14);
  bodyGroup.add(armRightPivot);
  const armRight = new THREE.Mesh(armGeo, furMat);
  armRight.position.set(0.05, -0.1, 0.16);
  armRight.rotation.set(-0.6, 0, -0.32);
  armRight.castShadow = true;
  armRightPivot.add(armRight);

  // Minimalist Sculpted White Tulip
  const tulipPivot = new THREE.Group();
  tulipPivot.position.set(0.09, -0.16, 0.28);
  tulipPivot.rotation.set(0.16, 0, -0.14);
  armRightPivot.add(tulipPivot);

  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.1, 0),
    new THREE.Vector3(0.03, 0.24, 0.025),
    new THREE.Vector3(0.06, 0.6, 0.04),
  ]);
  const stemGeo = track(new THREE.TubeGeometry(stemCurve, 18, 0.022, 10, false));
  const stem = new THREE.Mesh(stemGeo, stemMat);
  stem.castShadow = true;
  tulipPivot.add(stem);

  const leafGeo = track(new THREE.SphereGeometry(0.12, 14, 10));
  const leaf = new THREE.Mesh(leafGeo, leafMat);
  leaf.scale.set(0.38, 1.3, 0.14);
  leaf.position.set(-0.035, 0.24, 0.025);
  leaf.rotation.z = 0.52;
  tulipPivot.add(leaf);

  // Clean 3-Petal Cupped White Tulip Bud
  const blossomGroup = new THREE.Group();
  blossomGroup.position.set(0.06, 0.65, 0.04);
  tulipPivot.add(blossomGroup);

  const petalGeo = track(
    new THREE.SphereGeometry(0.14, 18, 14, 0, Math.PI * 1.15, 0, Math.PI * 0.88)
  );
  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    const petalHolder = new THREE.Group();
    petalHolder.rotation.y = angle;
    const petal = new THREE.Mesh(petalGeo, petalMat);
    petal.scale.set(0.95, 1.38, 0.76);
    petal.position.set(0, 0.055, 0.045);
    petal.rotation.x = 0.2;
    petal.castShadow = true;
    petalHolder.add(petal);
    blossomGroup.add(petalHolder);
  }

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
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
    eyeLeftGroup,
    eyeRightGroup,
    shadowDiscMat,
    shadowDisc,
    dispose,
  };
}
