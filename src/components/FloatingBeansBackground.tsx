'use client';

import React, { useEffect, useRef } from 'react';

interface FloatingBeansBackgroundProps {
  density?: 'light' | 'medium';
  className?: string;
}

export default function FloatingBeansBackground({
  density = 'light',
  className = '',
}: FloatingBeansBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    // Responsive bean count: fewer on mobile screens
    const isMobile = window.innerWidth < 768;
    const baseCount = density === 'light' ? 6 : 12;
    const count = isMobile ? Math.max(3, Math.floor(baseCount / 2)) : baseCount;

    interface AmbientBean {
      x: number;
      y: number;
      vx: number;
      vy: number;
      angle: number;
      vAngle: number;
      size: number;
      opacity: number;
      depth: number; // 0.5 to 1.2
    }

    const rect = canvas.getBoundingClientRect();
    const W = rect.width || 800;
    const H = rect.height || 600;

    const beans: AmbientBean[] = Array.from({ length: count }, () => {
      const depth = 0.5 + Math.random() * 0.7;
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25 * depth,
        vy: (Math.random() * 0.15 + 0.05) * depth,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.008,
        size: (10 + Math.random() * 8) * depth,
        opacity: (0.15 + Math.random() * 0.25) * depth,
        depth,
      };
    });

    const drawBean = (b: AmbientBean) => {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle);
      ctx.globalAlpha = b.opacity;

      const size = b.size;
      // Soft radial gradient for bean
      const grad = ctx.createRadialGradient(-size * 0.2, -size * 0.2, size * 0.1, 0, 0, size);
      grad.addColorStop(0, '#5A4237');
      grad.addColorStop(0.8, '#33241D');
      grad.addColorStop(1, '#241A16');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, 0, size, size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();

      // Subtle center crease
      ctx.beginPath();
      ctx.moveTo(-size * 0.75, 0);
      ctx.bezierCurveTo(-size * 0.2, -size * 0.2, size * 0.2, size * 0.2, size * 0.75, 0);
      ctx.strokeStyle = '#18100E';
      ctx.lineWidth = Math.max(1, size * 0.12);
      ctx.stroke();

      ctx.restore();
    };

    const render = () => {
      const currentRect = canvas.getBoundingClientRect();
      const currentW = currentRect.width;
      const currentH = currentRect.height;

      ctx.clearRect(0, 0, currentW, currentH);

      beans.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.vAngle;

        // Wrap around smoothly
        if (b.y > currentH + 30) {
          b.y = -30;
          b.x = Math.random() * currentW;
        }
        if (b.x < -30) b.x = currentW + 30;
        if (b.x > currentW + 30) b.x = -30;

        drawBean(b);
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none w-full h-full z-0 ${className}`}
      aria-hidden="true"
    />
  );
}
