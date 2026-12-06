import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildFloraModel, type FloraRig } from '../three/buildFloraModel';
import { FloraCharacter, type FloraExpression } from './FloraCharacter';

interface Flora3DCanvasProps {
  expression?: FloraExpression;
  breathingPhase?: 'Inspire' | 'Segure' | 'Expire' | null;
  size?: 'md' | 'lg' | 'hero';
  interactive?: boolean;
  onPoke?: (() => void) | undefined;
  ariaLabel?: string;
}

const SIZE_CLASSES: Record<'md' | 'lg' | 'hero', string> = {
  md: 'w-36 h-40 sm:w-44 sm:h-48',
  lg: 'w-48 h-52 sm:w-60 sm:h-64',
  hero: 'w-full h-56 sm:h-64',
};

const EXPRESSION_RIM_COLORS: Record<FloraExpression, string> = {
  calma: '#BAE6FD',
  feliz: '#FDE68A',
  ansiosa: '#DDD6FE',
  triste: '#FECDD3',
  cansada: '#FED7AA',
  listening: '#93C5FD',
  thinking: '#C7D2FE',
  breathing: '#A7F3D0',
};

const _targetRimColor = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function Flora3DCanvas({
  expression = 'calma',
  breathingPhase = null,
  size = 'md',
  interactive = true,
  onPoke,
  ariaLabel = 'Mascote Flora em 3D',
}: Flora3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const stateRef = useRef({
    expression,
    breathingPhase,
    pointerX: 0,
    pointerY: 0,
    pokeBoost: 0,
  });

  useEffect(() => {
    stateRef.current.expression = expression;
    stateRef.current.breathingPhase = breathingPhase;
  }, [expression, breathingPhase]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const initWidth = Math.max(container.clientWidth, 120);
    const initHeight = Math.max(container.clientHeight, 120);
    renderer.setSize(initWidth, initHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio Environment Reflection (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Generous framing so ears, tulip, and hop never clip at viewport edges
    const camera = new THREE.PerspectiveCamera(
      32,
      initWidth / initHeight,
      0.1,
      30
    );
    camera.position.set(0, 1.38, 4.95);
    camera.lookAt(0, 1.12, 0);

    // Soft Three-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight('#EAF6FF', '#F3ECE4', 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF8EE', 1.28);
    keyLight.position.set(2.6, 4.2, 3.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 12;
      const d = 2.2;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#BAE6FD', 0.95);
    rimLight.position.set(-2.8, 2.8, -2.4);
    scene.add(rimLight);

    // Build Minimalist Procedural 3D Flora
    const rig: FloraRig = buildFloraModel();
    scene.add(rig.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener(
      'webglcontextlost',
      handleContextLost
    );
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored
    );

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 60);
      const h = Math.max(entry.contentRect.height, 60);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let previousTime = performance.now();
    const startedAt = previousTime;
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (gl && typeof gl.fenceSync === 'function') {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) return;
            const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (status === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 80);
            }
          };
          frameId = window.setTimeout(poll, 5);
          return;
        }
      } catch {
        // Fallback pacing
      }
      frameId = window.setTimeout(cb, 80);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;
      const elapsed = (now - startedAt) / 1000;
      const {
        expression: expr,
        breathingPhase: bPhase,
        pointerX,
        pointerY,
        pokeBoost,
      } = stateRef.current;

      // Decay tap hop smoothly
      stateRef.current.pokeBoost = THREE.MathUtils.damp(
        pokeBoost,
        0,
        5.5,
        delta
      );
      // Spontaneous playful hops every few seconds so Flora feels alive
      const autoCycle = elapsed % 3.2;
      const autoHop = autoCycle < 0.55 ? Math.sin((autoCycle / 0.55) * Math.PI) * 0.32 : 0;
      const hop = Math.sin(Math.min(pokeBoost, 1) * Math.PI) * 0.26 + autoHop;

      // Breathing & idle body kinematics
      let breathScaleTarget = 1 + Math.sin(elapsed * 2.0) * 0.018;
      let tulipLiftTarget = Math.sin(elapsed * 2.4) * 0.3;
      if (bPhase === 'Inspire') {
        breathScaleTarget = 1.075;
        tulipLiftTarget = 0.2;
      } else if (bPhase === 'Segure') {
        breathScaleTarget = 1.075;
        tulipLiftTarget = 0.18;
      } else if (bPhase === 'Expire') {
        breathScaleTarget = 0.965;
        tulipLiftTarget = -0.06;
      }

      const currentBodyScale = THREE.MathUtils.damp(
        rig.bodyGroup.scale.y,
        breathScaleTarget,
        3.5,
        delta
      );
      rig.bodyGroup.scale.set(
        1 + (currentBodyScale - 1) * 0.55,
        currentBodyScale,
        1 + (currentBodyScale - 1) * 0.55
      );
      const idleFloat = Math.sin(elapsed * 2.2) * 0.09;
      rig.bodyGroup.position.y = 0.06 + hop + idleFloat;
      // Gentle free-floating drift and sway
      rig.bodyGroup.position.x = Math.sin(elapsed * 0.8) * 0.18;
      rig.bodyGroup.rotation.z = Math.sin(elapsed * 1.6) * 0.14 + autoHop * 0.6;

      // Subtle ground shadow response to hop & breathing
      const shadowScale = 1 - hop * 0.75 + (currentBodyScale - 1) * 0.6;
      rig.shadowDisc.scale.setScalar(shadowScale);
      rig.shadowDiscMat.opacity = Math.max(0.45, 0.9 - hop * 1.6);

      // Subtle playful rotation on tap + pointer follow
      const targetRootRotY =
        pointerX * 0.32 + Math.sin(elapsed * 0.9) * 0.55 + pokeBoost * Math.PI * 2 * (1 - pokeBoost);
      rig.root.rotation.y = THREE.MathUtils.damp(
        rig.root.rotation.y,
        targetRootRotY,
        5,
        delta
      );

      // Head tracking & emotional tilt
      const headTiltZ =
        expr === 'triste'
          ? 0.1
          : expr === 'ansiosa'
            ? -0.07
            : expr === 'listening'
              ? 0.12
              : Math.sin(elapsed * 1.7) * 0.16;
      rig.headGroup.rotation.y = THREE.MathUtils.damp(
        rig.headGroup.rotation.y,
        pointerX * 0.36 + Math.sin(elapsed * 1.3) * 0.3,
        6,
        delta
      );
      rig.headGroup.rotation.x = THREE.MathUtils.damp(
        rig.headGroup.rotation.x,
        -pointerY * 0.22 + (expr === 'cansada' ? 0.12 : 0),
        6,
        delta
      );
      rig.headGroup.rotation.z = THREE.MathUtils.damp(
        rig.headGroup.rotation.z,
        headTiltZ,
        4.5,
        delta
      );

      // Expressive Ears
      const baseEarZ =
        expr === 'listening'
          ? 0.22
          : expr === 'feliz'
            ? 0.36
            : expr === 'triste' || expr === 'ansiosa'
              ? 0.92
              : 0.52;
      const earWiggle =
        Math.sin(elapsed * 3.1) * 0.2 + autoHop * 1.2 + pokeBoost * Math.sin(elapsed * 18) * 0.2;
      rig.earLeftPivot.rotation.z = THREE.MathUtils.damp(
        rig.earLeftPivot.rotation.z,
        baseEarZ + earWiggle,
        6,
        delta
      );
      rig.earRightPivot.rotation.z = THREE.MathUtils.damp(
        rig.earRightPivot.rotation.z,
        -(baseEarZ - earWiggle),
        6,
        delta
      );

      // Arms & Tulip animation
      const leftWave =
        expr === 'feliz' || pokeBoost > 0.15
          ? 0.45 + Math.sin(elapsed * 8) * 0.25
          : 0.25 + Math.sin(elapsed * 3.2) * 0.35;
      rig.armLeftPivot.rotation.z = THREE.MathUtils.damp(
        rig.armLeftPivot.rotation.z,
        leftWave,
        6,
        delta
      );
      rig.armRightPivot.rotation.x = THREE.MathUtils.damp(
        rig.armRightPivot.rotation.x,
        -tulipLiftTarget,
        4,
        delta
      );
      rig.tulipPivot.rotation.z =
        -0.14 + Math.sin(elapsed * 2.4) * 0.25;

      // Natural Eye Blinking & Peaceful Breathing Eyes
      const blinkCycle = elapsed % 3.8;
      const isBlinking = blinkCycle > 3.64;
      const eyeTargetScaleY =
        isBlinking || expr === 'breathing' || expr === 'cansada' ? 0.14 : 1.0;
      const nextEyeY = THREE.MathUtils.damp(
        rig.eyeLeftGroup.scale.y,
        eyeTargetScaleY,
        18,
        delta
      );
      rig.eyeLeftGroup.scale.y = nextEyeY;
      rig.eyeRightGroup.scale.y = nextEyeY;

      // Smooth subtle rim light tint transition by mood
      _targetRimColor.set(
        EXPRESSION_RIM_COLORS[expr] ?? EXPRESSION_RIM_COLORS.calma
      );
      rimLight.color.lerp(_targetRimColor, Math.min(1, delta * 3));

      renderer.render(scene, camera);
      container.parentElement?.setAttribute('data-scene-ready', 'true');

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost
      );
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored
      );
      rig.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    stateRef.current.pointerX = Math.max(-1, Math.min(1, nx));
    stateRef.current.pointerY = Math.max(-1, Math.min(1, ny));
  };

  const handlePointerLeave = () => {
    stateRef.current.pointerX = 0;
    stateRef.current.pointerY = 0;
  };

  const handleTap = () => {
    stateRef.current.pokeBoost = 1;
    onPoke?.();
  };

  if (webglUnavailable) {
    return (
      <FloraCharacter
        expression={expression}
        breathingPhase={breathingPhase}
        size={size === 'hero' ? 'lg' : 'md'}
        interactive={interactive}
        onPoke={onPoke}
      />
    );
  }

  return (
    <div
      role={interactive ? 'button' : 'img'}
      tabIndex={interactive ? 0 : undefined}
      aria-label={ariaLabel}
      onClick={interactive ? handleTap : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleTap();
              }
            }
          : undefined
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative shrink-0 bg-transparent select-none ${SIZE_CLASSES[size]} ${
        interactive
          ? 'cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/60'
          : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="sereno-flora-halo pointer-events-none absolute inset-[12%] rounded-full blur-2xl"
        style={{ animation: 'sereno-flora-glow 5s ease-in-out infinite' }}
      />
      <div ref={containerRef} className="relative w-full h-full" />
      <span className="sereno-sparkle" aria-hidden="true" />
      <span className="sereno-sparkle" aria-hidden="true" />
      <span className="sereno-sparkle" aria-hidden="true" />
    </div>
  );
}
