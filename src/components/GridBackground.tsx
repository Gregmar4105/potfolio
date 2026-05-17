import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function GridBackground() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.003;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const spacing = 60;
      const cols = Math.ceil(canvas.width / spacing) + 1;
      const rows = Math.ceil(canvas.height / spacing) + 1;

      // Theme-based colors and opacities
      const isDark = theme === 'dark';
      
      // Lines: Orange-gold for dark, deeper amber-gold for light
      const strokeColor = isDark ? '245, 166, 35' : '217, 123, 21';
      
      // High contrast for light mode, refined for dark mode
      const lineOpacityMult = isDark ? 0.035 : 0.09;
      const dotOpacityMult = isDark ? 0.09 : 0.16;

      // Vertical lines
      for (let i = 0; i < cols; i++) {
        const x = i * spacing;
        const wave = Math.sin(time + i * 0.15) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.strokeStyle = `rgba(${strokeColor}, ${lineOpacityMult * wave})`;
        ctx.lineWidth = isDark ? 0.5 : 0.75;
        ctx.stroke();
      }

      // Horizontal lines
      for (let j = 0; j < rows; j++) {
        const y = j * spacing;
        const wave = Math.sin(time + j * 0.15) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.strokeStyle = `rgba(${strokeColor}, ${lineOpacityMult * wave})`;
        ctx.lineWidth = isDark ? 0.5 : 0.75;
        ctx.stroke();
      }

      // Intersection dots
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacing;
          const y = j * spacing;
          const pulse = Math.sin(time * 2 + (i + j) * 0.3) * 0.5 + 0.5;
          ctx.beginPath();
          ctx.arc(x, y, isDark ? 1.2 : 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${strokeColor}, ${dotOpacityMult * pulse})`;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 1,
      }}
    />
  );
}
