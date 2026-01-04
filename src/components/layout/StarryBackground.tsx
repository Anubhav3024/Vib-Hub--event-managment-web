import { useEffect, useRef, useState } from 'react';

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  angle: number;
  active: boolean;
}

const StarryBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [waveOffset, setWaveOffset] = useState(0);

  // Animate wave
  useEffect(() => {
    let animationId: number;
    const animateWave = () => {
      setWaveOffset(prev => (prev + 0.3) % 360);
      animationId = requestAnimationFrame(animateWave);
    };
    animateWave();
    return () => cancelAnimationFrame(animationId);
  }, []);

  // Stars, shooting stars, and particles canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const stars: { x: number; y: number; size: number; opacity: number; twinkleSpeed: number; twinkleOffset: number }[] = [];
    const shootingStars: ShootingStar[] = [];

    const createStars = () => {
      stars.length = 0;
      // Stars only in the sky area (top 75%)
      const skyHeight = canvas.height * 0.75;
      const numStars = Math.floor((canvas.width * skyHeight) / 4000);
      
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * skyHeight,
          size: Math.random() * 2.5 + 0.5,
          opacity: Math.random() * 0.9 + 0.1,
          twinkleSpeed: Math.random() * 0.03 + 0.01,
          twinkleOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    const createShootingStar = (): ShootingStar => {
      return {
        x: Math.random() * canvas.width * 0.8,
        y: Math.random() * canvas.height * 0.4,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 8 + 6,
        opacity: Math.random() * 0.6 + 0.4,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
        active: true,
      };
    };

    // Initialize shooting stars
    for (let i = 0; i < 3; i++) {
      const star = createShootingStar();
      star.active = false;
      shootingStars.push(star);
    }

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createStars();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw twinkling stars
      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset);
        const brightness = 0.5 + twinkle * 0.5;
        const currentOpacity = star.opacity * brightness;
        
        // Star core
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * brightness, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
        ctx.fill();
        
        // Star glow
        if (star.size > 1) {
          const gradient = ctx.createRadialGradient(
            star.x, star.y, 0,
            star.x, star.y, star.size * 4
          );
          gradient.addColorStop(0, `rgba(225, 200, 170, ${currentOpacity * 0.5})`);
          gradient.addColorStop(0.5, `rgba(225, 200, 170, ${currentOpacity * 0.2})`);
          gradient.addColorStop(1, 'rgba(225, 200, 170, 0)');
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 4, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        // Cross sparkle effect for bright stars
        if (star.size > 1.5 && brightness > 0.8) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${currentOpacity * 0.3})`;
          ctx.lineWidth = 0.5;
          const sparkleSize = star.size * 3 * brightness;
          
          ctx.beginPath();
          ctx.moveTo(star.x - sparkleSize, star.y);
          ctx.lineTo(star.x + sparkleSize, star.y);
          ctx.stroke();
          
          ctx.beginPath();
          ctx.moveTo(star.x, star.y - sparkleSize);
          ctx.lineTo(star.x, star.y + sparkleSize);
          ctx.stroke();
        }
      });

      // Draw and update shooting stars
      shootingStars.forEach((star, index) => {
        if (!star.active) {
          // Random chance to activate a shooting star
          if (Math.random() < 0.002) {
            shootingStars[index] = createShootingStar();
          }
          return;
        }

        // Draw shooting star trail
        const tailX = star.x - Math.cos(star.angle) * star.length;
        const tailY = star.y - Math.sin(star.angle) * star.length;
        
        const gradient = ctx.createLinearGradient(tailX, tailY, star.x, star.y);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
        gradient.addColorStop(0.6, `rgba(225, 200, 170, ${star.opacity * 0.5})`);
        gradient.addColorStop(1, `rgba(255, 255, 255, ${star.opacity})`);
        
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(star.x, star.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Glowing head
        const headGradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, 4);
        headGradient.addColorStop(0, `rgba(255, 255, 255, ${star.opacity})`);
        headGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.beginPath();
        ctx.arc(star.x, star.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = headGradient;
        ctx.fill();

        // Update position
        star.x += Math.cos(star.angle) * star.speed;
        star.y += Math.sin(star.angle) * star.speed;
        star.opacity -= 0.008;

        // Deactivate if off screen or faded
        if (star.x > canvas.width || star.y > canvas.height * 0.75 || star.opacity <= 0) {
          star.active = false;
        }
      });

      time += 1;
      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Generate animated wave path for ground
  const generateWavePath = (offset: number, amplitude: number) => {
    const wave1 = Math.sin((offset * Math.PI) / 180) * amplitude;
    const wave2 = Math.sin(((offset + 90) * Math.PI) / 180) * amplitude * 0.7;
    const wave3 = Math.sin(((offset + 180) * Math.PI) / 180) * amplitude * 0.5;
    
    return `M0,100 L100,100 L100,${75 + wave1} 
       C85,${75.5 + wave2} 70,${76 + wave3} 50,${75 + wave1} 
       C30,${74 + wave2} 15,${75.5 + wave3} 0,${75 + wave1} Z`;
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Night sky background - top 75% */}
      <div 
        className="absolute inset-x-0 top-0 h-[75%]" 
        style={{ 
          background: 'linear-gradient(180deg, #0a1a1f 0%, #12343b 40%, #2d545e 100%)' 
        }} 
      />

      {/* Moon with glow effects */}
      <div className="absolute top-[8%] right-[15%] w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32">
        {/* Outer glow */}
        <div 
          className="absolute inset-0 rounded-full animate-pulse"
          style={{
            background: 'radial-gradient(circle, rgba(225, 200, 170, 0.15) 0%, transparent 70%)',
            transform: 'scale(3)',
          }}
        />
        {/* Middle glow */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 245, 230, 0.2) 0%, transparent 60%)',
            transform: 'scale(2)',
          }}
        />
        {/* Inner glow */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 250, 240, 0.3) 0%, transparent 50%)',
            transform: 'scale(1.5)',
          }}
        />
        {/* Moon body */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #fffef5 0%, #f5e6c8 30%, #e8d4b0 60%, #d4c4a0 100%)',
            boxShadow: '0 0 40px rgba(255, 250, 240, 0.5), 0 0 80px rgba(225, 200, 170, 0.3)',
          }}
        />
        {/* Moon craters/texture */}
        <div 
          className="absolute inset-0 rounded-full overflow-hidden opacity-20"
          style={{
            background: `
              radial-gradient(circle at 25% 25%, rgba(180, 160, 140, 0.4) 0%, transparent 20%),
              radial-gradient(circle at 60% 40%, rgba(180, 160, 140, 0.3) 0%, transparent 15%),
              radial-gradient(circle at 45% 70%, rgba(180, 160, 140, 0.35) 0%, transparent 18%),
              radial-gradient(circle at 75% 65%, rgba(180, 160, 140, 0.25) 0%, transparent 12%),
              radial-gradient(circle at 30% 55%, rgba(180, 160, 140, 0.2) 0%, transparent 10%)
            `,
          }}
        />
        {/* Subtle shadow on moon edge */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'linear-gradient(135deg, transparent 40%, rgba(45, 84, 94, 0.15) 100%)',
          }}
        />
      </div>
      
      {/* Stars and shooting stars canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      
      {/* Sand ground with animated wave top - bottom 25% */}
      <svg 
        className="absolute inset-0 w-full h-full" 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="groundGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e1b382" />
            <stop offset="50%" stopColor="#c89666" />
            <stop offset="100%" stopColor="#a67b4a" />
          </linearGradient>
          <linearGradient id="groundHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 230, 200, 0.3)" />
            <stop offset="100%" stopColor="rgba(255, 230, 200, 0)" />
          </linearGradient>
        </defs>
        
        {/* Main ground */}
        <path 
          d={generateWavePath(waveOffset, 0.8)}
          fill="url(#groundGradient)"
        />
        
        {/* Subtle highlight on top edge */}
        <path 
          d={generateWavePath(waveOffset, 0.8)}
          fill="url(#groundHighlight)"
          style={{ clipPath: 'inset(0 0 95% 0)' }}
        />
      </svg>

      {/* Horizon glow effect */}
      <div 
        className="absolute inset-x-0 top-[70%] h-[10%]"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(225, 179, 130, 0.15) 50%, rgba(225, 179, 130, 0.25) 100%)'
        }}
      />

      {/* Moon light reflection on horizon */}
      <div 
        className="absolute top-[68%] right-[10%] w-[30%] h-[8%] opacity-20"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255, 250, 240, 0.4) 0%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default StarryBackground;
