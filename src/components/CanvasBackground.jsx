import React, { useEffect, useRef } from 'react';

export default function CanvasBackground({ shapeMode = 'icosahedron', colorPalette = 'cyberpunk', glitchIntensity = 'medium' }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, isHovered: false });
  const glitchTimerRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.isHovered = true;
      if (Math.random() < 0.15) {
        glitchTimerRef.current = Math.floor(Math.random() * 8) + 3;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Color definitions
    const getColors = () => {
      switch (colorPalette) {
        case 'matrix':
          return { primary: '#00ff66', secondary: '#00441b', accent: '#33ff88', bg: '#030a05' };
        case 'neon':
          return { primary: '#ffb700', secondary: '#b026ff', accent: '#ff00aa', bg: '#0a050f' };
        case 'void':
          return { primary: '#3b82f6', secondary: '#1e3a8a', accent: '#60a5fa', bg: '#030712' };
        case 'cyberpunk':
        default:
          return { primary: '#00f3ff', secondary: '#ff0055', accent: '#b026ff', bg: '#07080c' };
      }
    };

    // 3D Icosahedron setup
    const points = [];
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVertices = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    rawVertices.forEach(([x, y, z]) => {
      const len = Math.sqrt(x*x + y*y + z*z);
      points.push({ x: (x/len)*220, y: (y/len)*220, z: (z/len)*220 });
    });

    const edges = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dz = points[i].z - points[j].z;
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        if (dist < 280) {
          edges.push([i, j]);
        }
      }
    }

    // Particle system setup
    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: Math.random() * 2.5 + 1
    }));

    let angleX = 0;
    let angleY = 0;

    const render = () => {
      const colors = getColors();
      
      // Smooth mouse position
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.fillStyle = 'rgba(7, 8, 12, 0.3)';
      ctx.fillRect(0, 0, width, height);

      const isGlitched = glitchTimerRef.current > 0;
      if (isGlitched) glitchTimerRef.current--;

      if (shapeMode === 'icosahedron') {
        // Render 3D Rotating Polyhedron Mesh
        angleX += 0.005;
        angleY += 0.007;

        const centerX = width / 2 + (mouseRef.current.x - width / 2) * 0.08;
        const centerY = height / 2 + (mouseRef.current.y - height / 2) * 0.08;

        const projected = points.map(pt => {
          let x = pt.x;
          let y = pt.y;
          let z = pt.z;

          // Rotate around X
          let radX = angleX;
          let y1 = y * Math.cos(radX) - z * Math.sin(radX);
          let z1 = y * Math.sin(radX) + z * Math.cos(radX);

          // Rotate around Y
          let radY = angleY;
          let x2 = x * Math.cos(radY) + z1 * Math.sin(radY);
          let z2 = -x * Math.sin(radY) + z1 * Math.cos(radY);

          // Glitch displacement
          if (isGlitched && Math.random() < 0.4) {
            x2 += (Math.random() - 0.5) * 35;
            y1 += (Math.random() - 0.5) * 35;
          }

          const fov = 400;
          const scale = fov / (fov + z2 + 300);
          return {
            px: centerX + x2 * scale,
            py: centerY + y1 * scale,
            scale,
            z: z2
          };
        });

        // Draw Edges
        ctx.lineWidth = isGlitched ? 2.5 : 1.2;
        edges.forEach(([i, j]) => {
          const p1 = projected[i];
          const p2 = projected[j];

          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);

          if (isGlitched) {
            ctx.strokeStyle = Math.random() > 0.5 ? colors.secondary : colors.primary;
          } else {
            ctx.strokeStyle = `rgba(0, 243, 255, ${0.15 + (p1.scale - 0.5) * 0.4})`;
          }
          ctx.stroke();
        });

        // Draw Nodes
        projected.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.px, p.py, isGlitched ? 4 : 2.5 * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = colors.primary;
          ctx.fill();
        });

      } else if (shapeMode === 'grid') {
        // Perspective Cyber Grid Mode
        const horizon = height * 0.45;
        const speed = (Date.now() * 0.03) % 40;

        ctx.strokeStyle = colors.primary;
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.18;

        // Vertical perspective lines
        for (let x = -width; x < width * 2; x += 60) {
          ctx.beginPath();
          ctx.moveTo(x, height);
          ctx.lineTo(width / 2 + (x - width / 2) * 0.1, horizon);
          ctx.stroke();
        }

        // Horizontal moving lines
        for (let y = horizon; y < height; y += (y - horizon) * 0.18 + 4) {
          ctx.beginPath();
          ctx.moveTo(0, y + speed * 0.2);
          ctx.lineTo(width, y + speed * 0.2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1.0;

      } else if (shapeMode === 'torus') {
        // Concentric Orbit Rings Mode
        const cx = width / 2;
        const cy = height / 2;
        const t = Date.now() * 0.001;

        for (let r = 80; r <= 320; r += 60) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * (r % 120 === 0 ? 0.3 : -0.2));
          
          ctx.beginPath();
          ctx.strokeStyle = r % 120 === 0 ? colors.primary : colors.secondary;
          ctx.lineWidth = isGlitched ? 2.5 : 1;
          ctx.globalAlpha = 0.25;
          ctx.setLineDash(r % 120 === 0 ? [15, 10] : [30, 15, 5, 15]);
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

      } else if (shapeMode === 'particles') {
        // Interactive Matrix Nodes
        particles.forEach((p, idx) => {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          // Mouse attraction & connection lines
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
            ctx.strokeStyle = `rgba(0, 243, 255, ${0.4 - dist / 450})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = idx % 3 === 0 ? colors.secondary : colors.primary;
          ctx.fill();
        });
      }

      // Random Glitch Horizontal Slices across screen
      if (isGlitched) {
        const sliceY = Math.random() * height;
        const sliceHeight = Math.random() * 25 + 5;
        const sliceXOffset = (Math.random() - 0.5) * 60;

        ctx.drawImage(
          canvas,
          0, sliceY, width, sliceHeight,
          sliceXOffset, sliceY, width, sliceHeight
        );
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [shapeMode, colorPalette, glitchIntensity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: '#07080c' }}
    />
  );
}
