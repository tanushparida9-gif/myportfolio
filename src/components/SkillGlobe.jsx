import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function pointOnSphere(index, count, radius) {
  const y = 1 - ((index + 0.5) / count) * 2;
  const ring = Math.sqrt(1 - y * y);
  const theta = Math.PI * (3 - Math.sqrt(5)) * index;
  return new THREE.Vector3(Math.cos(theta) * ring * radius, y * radius, Math.sin(theta) * ring * radius);
}

export default function SkillGlobe({ skills, selectedId, onSelect }) {
  const hostRef = useRef(null);
  const selectRef = useRef(onSelect);
  const objectMap = useRef(new Map());
  selectRef.current = onSelect;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');

    scene.add(new THREE.AmbientLight(0xc8bda9, 1.9));
    const keyLight = new THREE.DirectionalLight(0xe5c98e, 2.6);
    keyLight.position.set(-3, 4, 5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x6c251f, 18, 9);
    rimLight.position.set(2, -1.5, -3);
    scene.add(rimLight);

    const globe = new THREE.Group();
    scene.add(globe);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.48, 56, 42),
      new THREE.MeshStandardMaterial({ color: 0x211f1a, roughness: 0.82, metalness: 0.18 }),
    );
    globe.add(sphere);

    const lineMaterial = new THREE.LineBasicMaterial({ color: 0xb69a5d, transparent: true, opacity: 0.2 });
    for (let lat = -60; lat <= 60; lat += 30) {
      const points = [];
      const phi = (lat * Math.PI) / 180;
      for (let lon = 0; lon <= 360; lon += 3) {
        const theta = (lon * Math.PI) / 180;
        points.push(new THREE.Vector3(1.493 * Math.cos(phi) * Math.cos(theta), 1.493 * Math.sin(phi), 1.493 * Math.cos(phi) * Math.sin(theta)));
      }
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), lineMaterial));
    }
    for (let lon = 0; lon < 180; lon += 30) {
      const points = [];
      const theta = (lon * Math.PI) / 180;
      for (let lat = -90; lat <= 90; lat += 3) {
        const phi = (lat * Math.PI) / 180;
        points.push(new THREE.Vector3(1.493 * Math.cos(phi) * Math.cos(theta), 1.493 * Math.sin(phi), 1.493 * Math.cos(phi) * Math.sin(theta)));
      }
      globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), lineMaterial));
    }

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.55, 48, 36),
      new THREE.MeshBasicMaterial({ color: 0x967947, transparent: true, opacity: 0.045, side: THREE.BackSide }),
    );
    globe.add(atmosphere);

    objectMap.current.clear();
    skills.forEach((skill, index) => {
      const markerMaterial = new THREE.MeshStandardMaterial({ color: 0xb99754, emissive: 0x392711, emissiveIntensity: 0.55, roughness: 0.48, metalness: 0.38 });
      const marker = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), markerMaterial);
      marker.position.copy(pointOnSphere(index, skills.length, 1.515));
      marker.userData.skillId = skill.id;
      globe.add(marker);
      objectMap.current.set(skill.id, marker);
    });

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.69, 0.006, 5, 160),
      new THREE.MeshBasicMaterial({ color: 0x8f2630, transparent: true, opacity: 0.72 }),
    );
    ring.rotation.x = Math.PI * 0.39;
    ring.rotation.y = Math.PI * 0.12;
    globe.add(ring);

    const resize = () => {
      const width = Math.max(host.clientWidth, 240);
      const height = Math.max(host.clientHeight, 240);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const clickable = Array.from(objectMap.current.values());
    const handleClick = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(clickable, false)[0];
      if (hit?.object?.userData?.skillId) selectRef.current?.(hit.object.userData.skillId);
    };
    renderer.domElement.addEventListener('click', handleClick);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let previous = 0;
    const animate = (time) => {
      const delta = previous ? Math.min(time - previous, 40) : 16;
      previous = time;
      if (!reduced) globe.rotation.y += delta * 0.000075;
      globe.rotation.x = -0.1;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('click', handleClick);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
      objectMap.current.clear();
    };
  }, [skills]);

  useEffect(() => {
    objectMap.current.forEach((marker, id) => {
      const active = id === selectedId;
      marker.scale.setScalar(active ? 1.75 : 1);
      marker.material.color.set(active ? 0xe4c47c : 0xb99754);
      marker.material.emissiveIntensity = active ? 1.55 : 0.55;
    });
  }, [selectedId]);

  return <div className="globe-canvas" ref={hostRef} aria-hidden="true" />;
}
