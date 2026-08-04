import { useEffect, useRef } from 'react';
import { motion, useAnimationFrame } from 'framer-motion';

// Blueprint grid — thin construction lines, 5% opacity
export function BlueprintLayer() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const draw = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;

      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = '#454C56';
      ctx.lineWidth = 0.4;

      const gridSize = 80;

      // Vertical lines
      for (let x = 0; x <= W; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y <= H; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Intersection marks
      ctx.fillStyle = '#454C56';
      for (let x = 0; x <= W; x += gridSize) {
        for (let y = 0; y <= H; y += gridSize) {
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Occasional longer guide lines
      ctx.strokeStyle = '#454C56';
      ctx.lineWidth = 0.2;
      ctx.setLineDash([4, 8]);
      const diagonalPoints = [[0.15, 0.1, 0.85, 0.9], [0.8, 0.05, 0.2, 0.95]];
      diagonalPoints.forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(W * x1, H * y1);
        ctx.lineTo(W * x2, H * y2);
        ctx.stroke();
      });
      ctx.setLineDash([]);
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, []);

  return (
    <div
      className="bg-layer bg-blueprint"
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', display: 'block' }}
      />
    </div>
  );
}
