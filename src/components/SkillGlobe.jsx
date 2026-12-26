import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function pointOnSphere(index, count, radius) {
  const y = 1 - ((index + 0.5) / count) * 2;
  const ring = Math.sqrt(1 - y * y);
  const theta = Math.PI * (3 - Math.sqrt(5)) * index;
  return new THREE.Vector3(
    Math.cos(theta) * ring * radius,
    y * radius,
    Math.sin(theta) * ring * radius,
  );
}

const GROUP_COLORS = {
  Finance: 0x3b82f6,
  Quantitative: 0x60a5fa,
  Tools: 0x93c5fd,
  Technology: 0x38bdf8,
  Communication: 0xcbd5e1,
  Leadership: 0x818cf8,
};

export default function SkillGlobe({ skills, selectedId, onSelect }) {
  const hostRef = useRef(null);
  const selectRef = useRef(onSelect);
  const objectMap = useRef(new Map());
  const selectedRef = useRef(selectedId);
  const [hovered, setHovered] = useState(null);
  const [webglError, setWebglError] = useState(false);

  selectRef.current = onSelect;
  selectedRef.current = selectedId;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      setWebglError(true);
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 6.15);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

<<<<<<< HEAD
    // Explicit CSS sizing prevents any feedback loop with ResizeObserver
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.style.touchAction = 'none';
    host.appendChild(renderer.domElement);

    // Institutional cool lighting matched to the navy & steel-blue palette
    scene.add(new THREE.AmbientLight(0xdbeafe, 1.35));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(-3, 4, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x60a5fa, 1.1);
    fillLight.position.set(3.5, -2, 2);
    scene.add(fillLight);
=======
    scene.add(new THREE.AmbientLight(0xb5c8e3, 1.9));
    const keyLight = new THREE.DirectionalLight(0xdbe8fb, 2.6);
    keyLight.position.set(-3, 4, 5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x527dbb, 18, 9);
    rimLight.position.set(2, -1.5, -3);
    scene.add(rimLight);
>>>>>>> origin/main1

    const globe = new THREE.Group();
    globe.rotation.x = 0.14;
    globe.rotation.y = -0.35;
    scene.add(globe);

    // Deep institutional navy core
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.42, 48, 36),
      new THREE.MeshStandardMaterial({
        color: 0x13294b,
        roughness: 0.72,
        metalness: 0.22,
      }),
    );
    globe.add(sphere);

    // Latitude / longitude steel-blue wireframe lattice
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.22,
    });
    for (let lat = -60; lat <= 60; lat += 30) {
      const points = [];
      const phi = (lat * Math.PI) / 180;
      for (let lon = 0; lon <= 360; lon += 4) {
        const theta = (lon * Math.PI) / 180;
        points.push(
          new THREE.Vector3(
            1.432 * Math.cos(phi) * Math.cos(theta),
            1.432 * Math.sin(phi),
            1.432 * Math.cos(phi) * Math.sin(theta),
          ),
        );
      }
      globe.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(points),
          lineMaterial,
        ),
      );
    }
    for (let lon = 0; lon < 180; lon += 30) {
      const points = [];
      const theta = (lon * Math.PI) / 180;
      for (let lat = -90; lat <= 90; lat += 4) {
        const phi = (lat * Math.PI) / 180;
        points.push(
          new THREE.Vector3(
            1.432 * Math.cos(phi) * Math.cos(theta),
            1.432 * Math.sin(phi),
            1.432 * Math.cos(phi) * Math.sin(theta),
          ),
        );
      }
      globe.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(points),
          lineMaterial,
        ),
      );
    }

    // Subtle crisp outer rim halo
    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.5, 40, 32),
      new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.08,
        side: THREE.BackSide,
      }),
    );
    globe.add(atmosphere);

    // Subtle orbital meridian ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.64, 0.006, 6, 160),
      new THREE.MeshBasicMaterial({
        color: 0x2557a7,
        transparent: true,
        opacity: 0.55,
      }),
    );
    ring.rotation.x = Math.PI * 0.42;
    ring.rotation.y = Math.PI * 0.14;
    globe.add(ring);

    // Interactive skill nodes with larger invisible hit-targets for easy clicking
    const hitTargets = [];
    objectMap.current.clear();
    skills.forEach((skill, index) => {
      const baseColor = GROUP_COLORS[skill.group] ?? 0x60a5fa;
      const isSelected = skill.id === selectedRef.current;
      const markerMaterial = new THREE.MeshStandardMaterial({
        color: isSelected ? 0xffffff : baseColor,
        emissive: isSelected ? 0x38bdf8 : baseColor,
        emissiveIntensity: isSelected ? 1.4 : 0.45,
        roughness: 0.3,
        metalness: 0.25,
      });
      const marker = new THREE.Mesh(
        new THREE.SphereGeometry(0.056, 16, 12),
        markerMaterial,
      );
      const pos = pointOnSphere(index, skills.length, 1.46);
      marker.position.copy(pos);
      marker.scale.setScalar(isSelected ? 1.65 : 1);
      marker.userData = { skillId: skill.id, baseColor };
      globe.add(marker);
      objectMap.current.set(skill.id, marker);

      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 10, 8),
        new THREE.MeshBasicMaterial({ visible: false }),
      );
      hit.position.copy(pos);
      hit.userData = { skillId: skill.id, skill };
      globe.add(hit);
      hitTargets.push(hit);
    });

    // Safe ResizeObserver measuring the outer frame with bounded dimensions
    let lastW = 0;
    let lastH = 0;
    const resize = () => {
      const rect = host.getBoundingClientRect();
      const width = Math.max(Math.round(rect.width), 240);
      const height = Math.max(Math.min(Math.round(rect.height), 520), 240);
      if (width === lastW && height === lastH) return;
      lastW = width;
      lastH = height;
      // updateStyle=false keeps CSS width/height strictly 100%, breaking any feedback loop
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    // Drag-to-rotate + hover tooltip + click selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let movedDistance = 0;
    let prevX = 0;
    let prevY = 0;
    let autoSpin = true;

    const getHit = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      return raycaster.intersectObjects(hitTargets, false)[0] ?? null;
    };

    const onPointerDown = (event) => {
      isDragging = true;
      autoSpin = false;
      movedDistance = 0;
      prevX = event.clientX;
      prevY = event.clientY;
      renderer.domElement.style.cursor = 'grabbing';
      renderer.domElement.setPointerCapture?.(event.pointerId);
    };

    const onPointerMove = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (isDragging) {
        const dx = event.clientX - prevX;
        const dy = event.clientY - prevY;
        movedDistance += Math.abs(dx) + Math.abs(dy);
        globe.rotation.y += dx * 0.008;
        globe.rotation.x = Math.max(-0.85, Math.min(0.85, globe.rotation.x + dy * 0.006));
        prevX = event.clientX;
        prevY = event.clientY;
        setHovered(null);
        return;
      }
      const hit = getHit(event);
      if (hit?.object?.userData?.skill) {
        const s = hit.object.userData.skill;
        renderer.domElement.style.cursor = 'pointer';
        setHovered({
          label: s.label,
          group: s.group,
          x: Math.min(Math.max(event.clientX - rect.left, 80), rect.width - 80),
          y: Math.max(event.clientY - rect.top - 16, 28),
        });
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHovered(null);
      }
    };

    const onPointerUp = (event) => {
      const wasClick = movedDistance < 6;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      renderer.domElement.releasePointerCapture?.(event.pointerId);
      if (wasClick) {
        const hit = getHit(event);
        if (hit?.object?.userData?.skillId) {
          selectRef.current?.(hit.object.userData.skillId);
        }
      }
    };

    const onPointerLeave = () => {
      isDragging = false;
      autoSpin = true;
      setHovered(null);
      renderer.domElement.style.cursor = 'grab';
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointerleave', onPointerLeave);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let previous = 0;
    const animate = (time) => {
      const delta = previous ? Math.min(time - previous, 40) : 16;
      previous = time;
      if (!reduced && autoSpin) {
        globe.rotation.y += delta * 0.00018;
      }
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointerleave', onPointerLeave);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      if (dom.parentNode === host) host.removeChild(dom);
      objectMap.current.clear();
    };
  }, [skills]);

  useEffect(() => {
    objectMap.current.forEach((marker, id) => {
      const active = id === selectedId;
      marker.scale.setScalar(active ? 1.65 : 1);
      marker.material.color.set(active ? 0xffffff : marker.userData.baseColor);
      marker.material.emissive.set(active ? 0x38bdf8 : marker.userData.baseColor);
      marker.material.emissiveIntensity = active ? 1.45 : 0.45;
    });
  }, [selectedId]);

  if (webglError) {
    return (
      <div className="globe-fallback">
        <p>Interactive 3D view is unavailable in this browser.</p>
        <span>Use the skill directory below to inspect every capability.</span>
      </div>
    );
  }

  return (
    <div className="globe-wrapper">
      <div
        className="globe-canvas"
        ref={hostRef}
        role="img"
        aria-label="Interactive 3D globe mapping Tanush Parida's skills. Drag to rotate or click a node; full keyboard directory is available below."
      />
      {hovered && (
        <div
          className="globe-tooltip"
          style={{ left: `${hovered.x}px`, top: `${hovered.y}px` }}
        >
          <span className="globe-tooltip-group">{hovered.group}</span>
          <strong>{hovered.label}</strong>
        </div>
      )}
      <div className="globe-hint" aria-hidden="true">
        Drag to rotate · Click node to inspect
      </div>
    </div>
  );
}
