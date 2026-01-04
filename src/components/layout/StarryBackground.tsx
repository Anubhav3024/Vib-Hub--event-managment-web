import { useEffect, useRef } from 'react';

const StarryBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawStars();
    };

    const stars: { x: number; y: number; size: number; opacity: number; twinkleSpeed: number }[] = [];

    const createStars = () => {
      stars.length = 0;
      const numStars = Math.floor((canvas.width * canvas.height) / 8000);
      
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.02 + 0.01,
        });
      }
    };

    const drawStars = () => {
      createStars();
      animate();
    };

    let animationId: number;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(225, 179, 130, ${star.opacity * twinkle})`;
        ctx.fill();
        
        // Add glow effect for larger stars
        if (star.size > 1.2) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(
            star.x, star.y, 0,
            star.x, star.y, star.size * 2
          );
          gradient.addColorStop(0, `rgba(225, 179, 130, ${star.opacity * twinkle * 0.3})`);
          gradient.addColorStop(1, 'rgba(225, 179, 130, 0)');
          ctx.fillStyle = gradient;
          ctx.fill();
        }
      });

      time += 1;
      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Night blue left side with stars */}
      <div className="absolute inset-y-0 left-0 w-1/2 lg:w-[55%]" style={{ background: 'linear-gradient(135deg, #12343b 0%, #2d545e 100%)' }}>
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>
      
      {/* Sand tan right side */}
      <div className="absolute inset-y-0 right-0 w-1/2 lg:w-[45%]" style={{ background: 'linear-gradient(135deg, #e1b382 0%, #c89666 100%)' }} />
      
      {/* Diagonal blend overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(115deg, transparent 45%, rgba(225, 179, 130, 0.1) 50%, transparent 55%)',
        }}
      />
    </div>
  );
};

export default StarryBackground;
