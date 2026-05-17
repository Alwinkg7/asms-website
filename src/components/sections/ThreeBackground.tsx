import { useEffect, useRef } from "react";

export function ThreeBackground() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    (async () => {
      const THREE = await import("three");
      if (cancelled || !ref.current) return;
      const container = ref.current;
      const w = container.clientWidth, h = container.clientHeight;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 1000);
      camera.position.z = 50;
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      container.appendChild(renderer.domElement);

      // Particles
      const N = 1500;
      const positions = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        positions[i*3]   = (Math.random()-0.5) * 120;
        positions[i*3+1] = (Math.random()-0.5) * 80;
        positions[i*3+2] = (Math.random()-0.5) * 80;
      }
      const geom = new THREE.BufferGeometry();
      geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({ size: 0.15, color: 0xffffff, transparent: true, opacity: 0.6 });
      const points = new THREE.Points(geom, mat);
      scene.add(points);

      // Wireframes
      const wires: any[] = [];
      for (let i = 0; i < 4; i++) {
        const g = new THREE.IcosahedronGeometry(4 + Math.random()*3, 0);
        const eg = new THREE.EdgesGeometry(g);
        const m = new THREE.LineBasicMaterial({ color: 0x6C63FF, transparent: true, opacity: 0.25 });
        const ls = new THREE.LineSegments(eg, m);
        ls.position.set((Math.random()-0.5)*60, (Math.random()-0.5)*40, (Math.random()-0.5)*30);
        scene.add(ls);
        wires.push(ls);
      }

      let mx = 0, my = 0;
      const onMove = (e: MouseEvent) => {
        mx = (e.clientX / window.innerWidth - 0.5);
        my = (e.clientY / window.innerHeight - 0.5);
      };
      window.addEventListener("mousemove", onMove);

      const onResize = () => {
        const W = container.clientWidth, H = container.clientHeight;
        camera.aspect = W / H; camera.updateProjectionMatrix();
        renderer.setSize(W, H);
      };
      window.addEventListener("resize", onResize);

      let raf = 0;
      const animate = () => {
        raf = requestAnimationFrame(animate);
        points.rotation.y += 0.0008;
        points.rotation.x += 0.0003;
        points.rotation.y += (mx * 0.3 - points.rotation.y) * 0.02;
        points.rotation.x += (my * 0.3 - points.rotation.x) * 0.02;
        wires.forEach((w, i) => { w.rotation.x += 0.001 + i*0.0003; w.rotation.y += 0.0015; });
        renderer.render(scene, camera);
      };
      animate();

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("resize", onResize);
        geom.dispose(); mat.dispose();
        wires.forEach(w => { w.geometry.dispose(); (w.material as any).dispose(); });
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      };
    })();
    return () => { cancelled = true; cleanup?.(); };
  }, []);
  return (
    <div ref={ref} className="absolute inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-bg/0 via-bg/40 to-bg pointer-events-none" />
    </div>
  );
}
