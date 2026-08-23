import React, { useEffect, useRef } from 'react';

export default function Architectural3DParticles({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = 0;
    let height = 0;
    let isVisible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const updateSize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };
    updateSize();

    const isMobile = window.innerWidth < 768;

    // Smooth inertia motion tracking
    const motion = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / width - 0.5;
      const ny = (e.clientY - rect.top) / height - 0.5;
      motion.targetX = nx * 1.1;
      motion.targetY = ny * 1.1;
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        const rect = canvas.getBoundingClientRect();
        const nx = (e.touches[0].clientX - rect.left) / width - 0.5;
        const ny = (e.touches[0].clientY - rect.top) / height - 0.5;
        motion.targetX = nx * 1.4;
        motion.targetY = ny * 1.4;
      }
    };

    const handleOrientation = (e) => {
      if (e.gamma !== null && e.beta !== null) {
        const gx = Math.min(Math.max(e.gamma, -45), 45) / 45;
        const gy = Math.min(Math.max(e.beta - 40, -45), 45) / 45;
        motion.targetX = gx * 1.0;
        motion.targetY = gy * 1.0;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    }
    window.addEventListener('resize', updateSize);

    // Battery optimization
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    // ── 1. Fine Golden Architectural Stardust Nodes ──
    const NODE_COUNT = isMobile ? 36 : 60;
    const nodes = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: (Math.random() - 0.5) * (isMobile ? 550 : 950),
        y: (Math.random() - 0.5) * (isMobile ? 650 : 700),
        z: (Math.random() - 0.5) * (isMobile ? 380 : 550),
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        vz: (Math.random() - 0.5) * 0.35,
        size: isMobile ? Math.random() * 2.0 + 1.2 : Math.random() * 2.5 + 1.4,
        isGold: Math.random() > 0.35,
        pulseSpeed: Math.random() * 0.035 + 0.015,
        phase: Math.random() * Math.PI * 2
      });
    }

    // ── 2. CAD Crosshair Dimension Markers (+) ──
    const MARKER_COUNT = isMobile ? 6 : 10;
    const markers = [];
    for (let m = 0; m < MARKER_COUNT; m++) {
      markers.push({
        x: (Math.random() - 0.5) * (isMobile ? 450 : 850),
        y: (Math.random() - 0.5) * (isMobile ? 550 : 600),
        z: (Math.random() - 0.5) * 350,
        size: isMobile ? 5 : 7,
        alpha: Math.random() * 0.3 + 0.2
      });
    }

    // ── 3. 3D Architectural Wireframe Cubes & Prisms ──
    const CUBE_VERTICES = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ];
    const CUBE_EDGES = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];

    const OCTA_VERTICES = [
      [0, -1.35, 0], [0, 1.35, 0],
      [-1, 0, 0], [1, 0, 0],
      [0, 0, -1], [0, 0, 1]
    ];
    const OCTA_EDGES = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2]
    ];

    const structures = isMobile
      ? [
          { type: 'cube', x: 130, y: -150, z: 10, size: 44, rotX: 0.2, rotY: 0.3, rotZ: 0.1, speedX: 0.006, speedY: 0.009, color: 'rgba(200, 155, 60, 0.65)', ring: true },
          { type: 'octa', x: 140, y: 150, z: -30, size: 36, rotX: 0.4, rotY: 0.2, rotZ: 0.3, speedX: -0.006, speedY: 0.007, color: 'rgba(14, 165, 233, 0.6)', ring: false },
          { type: 'cube', x: -130, y: -170, z: -40, size: 32, rotX: 0.1, rotY: 0.5, rotZ: 0.2, speedX: 0.005, speedY: -0.005, color: 'rgba(200, 155, 60, 0.5)', ring: false }
        ]
      : [
          { type: 'cube', x: 380, y: -60, z: 20, size: 68, rotX: 0.2, rotY: 0.3, rotZ: 0.1, speedX: 0.005, speedY: 0.007, color: 'rgba(200, 155, 60, 0.65)', ring: true },
          { type: 'octa', x: 270, y: 130, z: -40, size: 52, rotX: 0.4, rotY: 0.2, rotZ: 0.3, speedX: -0.006, speedY: 0.006, color: 'rgba(14, 165, 233, 0.6)', ring: true },
          { type: 'cube', x: -360, y: -90, z: -70, size: 46, rotX: 0.1, rotY: 0.5, rotZ: 0.2, speedX: 0.004, speedY: -0.004, color: 'rgba(200, 155, 60, 0.5)', ring: false },
          { type: 'octa', x: -280, y: 150, z: -20, size: 40, rotX: 0.3, rotY: 0.6, rotZ: 0.1, speedX: -0.005, speedY: 0.006, color: 'rgba(200, 155, 60, 0.5)', ring: false }
        ];

    const fov = isMobile ? 380 : 480;
    const project = (x, y, z, cx, cy) => {
      const scale = fov / (fov + z);
      return {
        x: cx + x * scale,
        y: cy + y * scale,
        scale,
        visible: z > -fov + 20
      };
    };

    const rotate3D = (x, y, z, rx, ry) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      return { x: x1, y: y2, z: z2 };
    };

    let frame = 0;

    const render = () => {
      animId = requestAnimationFrame(render);
      if (!isVisible) return;

      frame++;
      ctx.clearRect(0, 0, width, height);

      motion.x += (motion.targetX - motion.x) * 0.05;
      motion.y += (motion.targetY - motion.y) * 0.05;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const globalRotX = motion.y * 0.4 + Math.sin(frame * 0.006) * 0.06;
      const globalRotY = motion.x * 0.55 + frame * 0.0028;

      // ── A. Draw CAD Crosshairs (+) ──
      markers.forEach((m) => {
        const rotated = rotate3D(m.x, m.y, m.z, globalRotX, globalRotY);
        const proj = project(rotated.x, rotated.y, rotated.z, cx, cy);
        if (!proj.visible) return;

        const arm = m.size * proj.scale;
        ctx.strokeStyle = `rgba(200, 155, 60, ${m.alpha * proj.scale * 0.9})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(proj.x - arm, proj.y);
        ctx.lineTo(proj.x + arm, proj.y);
        ctx.moveTo(proj.x, proj.y - arm);
        ctx.lineTo(proj.x, proj.y + arm);
        ctx.stroke();
      });

      // ── B. Update and Project 3D Nodes ──
      const projectedNodes = [];
      const boundX = isMobile ? 300 : 500;
      const boundY = isMobile ? 340 : 370;
      const boundZ = isMobile ? 220 : 300;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        n.z += n.vz;

        if (n.x > boundX) n.x = -boundX;
        if (n.x < -boundX) n.x = boundX;
        if (n.y > boundY) n.y = -boundY;
        if (n.y < -boundY) n.y = -boundY;
        if (n.z > boundZ) n.z = -boundZ;
        if (n.z < -boundZ) n.z = -boundZ;

        const rotated = rotate3D(n.x, n.y, n.z, globalRotX, globalRotY);
        const proj = project(rotated.x, rotated.y, rotated.z, cx, cy);

        projectedNodes.push({
          ...proj,
          z: rotated.z,
          isGold: n.isGold,
          size: n.size,
          pulse: Math.sin(frame * n.pulseSpeed + n.phase) * 0.35 + 0.65
        });
      }

      // ── C. Draw 3D Connecting Blueprint Constellation Lines ──
      const lineThreshold = isMobile ? 90 : 120;
      ctx.lineWidth = isMobile ? 0.7 : 0.8;

      for (let i = 0; i < projectedNodes.length; i++) {
        const p1 = projectedNodes[i];
        if (!p1.visible) continue;

        for (let j = i + 1; j < projectedNodes.length; j++) {
          const p2 = projectedNodes[j];
          if (!p2.visible) continue;

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < lineThreshold) {
            const alpha = (1 - dist / lineThreshold) * 0.25 * Math.min(p1.scale, p2.scale);
            ctx.strokeStyle = p1.isGold || p2.isGold
              ? `rgba(200, 155, 60, ${alpha * 1.2})`
              : `rgba(14, 165, 233, ${alpha * 0.85})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // ── D. Draw 3D Floating Wireframe Cubes & Octahedrons ──
      structures.forEach((st) => {
        st.rotX += st.speedX;
        st.rotY += st.speedY;

        const vertices = st.type === 'cube' ? CUBE_VERTICES : OCTA_VERTICES;
        const edges = st.type === 'cube' ? CUBE_EDGES : OCTA_EDGES;

        const projVertices = vertices.map(([vx, vy, vz]) => {
          const localRot = rotate3D(vx * st.size, vy * st.size, vz * st.size, st.rotX, st.rotY);
          const worldPos = rotate3D(
            st.x + localRot.x,
            st.y + localRot.y,
            st.z + localRot.z,
            globalRotX,
            globalRotY
          );
          return project(worldPos.x, worldPos.y, worldPos.z, cx, cy);
        });

        // Wireframe edges with glow
        ctx.strokeStyle = st.color;
        ctx.lineWidth = isMobile ? 1.2 : 1.4;
        edges.forEach(([i1, i2]) => {
          const v1 = projVertices[i1];
          const v2 = projVertices[i2];
          if (v1.visible && v2.visible) {
            ctx.beginPath();
            ctx.moveTo(v1.x, v1.y);
            ctx.lineTo(v2.x, v2.y);
            ctx.stroke();
          }
        });

        // Orbital Ring
        if (st.ring) {
          const centerWorld = rotate3D(st.x, st.y, st.z, globalRotX, globalRotY);
          const centerProj = project(centerWorld.x, centerWorld.y, centerWorld.z, cx, cy);
          if (centerProj.visible) {
            ctx.strokeStyle = 'rgba(200, 155, 60, 0.25)';
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.arc(centerProj.x, centerProj.y, st.size * 1.45 * centerProj.scale, 0, Math.PI * 2, false);
            ctx.stroke();
          }
        }

        // Glowing Corner points
        projVertices.forEach((v) => {
          if (v.visible) {
            ctx.fillStyle = st.color;
            ctx.shadowColor = '#C89B3C';
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(v.x, v.y, 2.2 * v.scale, 0, Math.PI * 2, false);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        });
      });

      // ── E. Draw 3D Stardust Nodes ──
      projectedNodes.forEach((p) => {
        if (!p.visible) return;
        const radius = p.size * p.scale * p.pulse;
        const alpha = Math.min(0.8, Math.max(0.25, p.scale * 0.7));

        if (p.isGold) {
          ctx.fillStyle = `rgba(200, 155, 60, ${alpha})`;
          ctx.shadowColor = '#C89B3C';
          ctx.shadowBlur = 6 * p.scale;
        } else {
          ctx.fillStyle = `rgba(14, 165, 233, ${alpha * 0.85})`;
          ctx.shadowColor = '#0EA5E9';
          ctx.shadowBlur = 5 * p.scale;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1.0, radius), 0, Math.PI * 2, false);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (window.DeviceOrientationEvent) {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
      window.removeEventListener('resize', updateSize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 2 }}
    />
  );
}
