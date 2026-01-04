import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speedX: number;
  speedY: number;
  color: string;
}

const StarryBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [waveOffset, setWaveOffset] = useState(0);

  // Animate wave
  useEffect(() => {
    let animationId: number;
    const animateWave = () => {
      setWaveOffset(prev => (prev + 0.5) % 360);
      animationId = requestAnimationFrame(animateWave);
    };
    animateWave();
    return () => cancelAnimationFrame(animationId);
  }, []);

  // Stars and particles canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const stars: { x: number; y: number; size: number; opacity: number; twinkleSpeed: number }[] = [];
    const particles: Particle[] = [];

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

    const createParticles = () => {
      particles.length = 0;
      const numParticles = Math.floor((canvas.width * canvas.height) / 15000);
      
      for (let i = 0; i < numParticles; i++) {
        const isBlue = Math.random() > 0.5;
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.4 + 0.1,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.2 - 0.1,
          color: isBlue ? 'rgba(45, 84, 94, ' : 'rgba(225, 179, 130, ',
        });
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createStars();
      createParticles();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw stars
      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(225, 179, 130, ${star.opacity * twinkle})`;
        ctx.fill();
        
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

      // Draw and update floating particles
      particles.forEach((particle) => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Wrap around screen
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Gentle floating motion
        const floatOffset = Math.sin(time * 0.01 + particle.x * 0.01) * 0.5;
        
        // Draw particle with glow
        const glowOpacity = particle.opacity * (0.7 + Math.sin(time * 0.02 + particle.y * 0.01) * 0.3);
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y + floatOffset, particle.size, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y + floatOffset, 0,
          particle.x, particle.y + floatOffset, particle.size * 2
        );
        gradient.addColorStop(0, particle.color + glowOpacity + ')');
        gradient.addColorStop(1, particle.color + '0)');
        ctx.fillStyle = gradient;
        ctx.fill();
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

  // Generate animated wave path
  const generateWavePath = (offset: number, baseY: number) => {
    const wave1 = Math.sin((offset * Math.PI) / 180) * 2;
    const wave2 = Math.sin(((offset + 120) * Math.PI) / 180) * 1.5;
    const wave3 = Math.sin(((offset + 240) * Math.PI) / 180) * 1;
    
    return `M100,0 L100,100 L0,100 L0,${85 + wave1 + baseY} 
       C10,${80 + wave2 + baseY} 20,${70 + wave3 + baseY} 30,${65 + wave1 + baseY} 
       C45,${58 + wave2 + baseY} 55,${55 + wave3 + baseY} 60,${45 + wave1 + baseY} 
       C65,${35 + wave2 + baseY} 68,${25 + wave3 + baseY} 72,${18 + wave1 + baseY} 
       C78,${8 + wave2 + baseY} 85,${2 + wave3 + baseY} 100,0 Z`;
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Night blue background */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #12343b 0%, #2d545e 100%)' }} />
      
      {/* Stars and particles canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      
      {/* Animated curved wave divider with sand tan */}
      <svg 
        className="absolute inset-0 w-full h-full" 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
        style={{ transform: 'scaleX(-1)' }}
      >
        <defs>
          <linearGradient id="sandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e1b382" />
            <stop offset="100%" stopColor="#c89666" />
          </linearGradient>
          <linearGradient id="sandGradientLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(225, 179, 130, 0.3)" />
            <stop offset="100%" stopColor="rgba(200, 150, 102, 0.3)" />
          </linearGradient>
        </defs>
        
        {/* Background wave layer */}
        <path 
          d={generateWavePath(waveOffset * 0.7, 3)}
          fill="url(#sandGradientLight)"
          style={{ transition: 'none' }}
        />
        
        {/* Main wave */}
        <path 
          d={generateWavePath(waveOffset, 0)}
          fill="url(#sandGradient)"
          style={{ transition: 'none' }}
        />
      </svg>
    </div>
  );
};

export default StarryBackground;
