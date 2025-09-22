import { useEffect, useRef } from "react";

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  size: number;
  shape: 'circle' | 'square' | 'heart';
}

const CONFETTI_COLORS = [
  '#FF69B4', // Hot pink
  '#FFB6C1', // Light pink
  '#FF1493', // Deep pink
  '#FFD700', // Gold
  '#FF6B8A', // Romantic pink
  '#FFC0CB', // Light pink variant
];

export default function ConfettiAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const confettiPieces = useRef<ConfettiPiece[]>([]);
  const animationRef = useRef<number>();

  const createConfettiPiece = (): ConfettiPiece => {
    const canvas = canvasRef.current;
    if (!canvas) return {} as ConfettiPiece;

    return {
      x: Math.random() * canvas.width,
      y: -10,
      vx: (Math.random() - 0.5) * 3,
      vy: Math.random() * 3 + 2,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 6,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      size: Math.random() * 8 + 4,
      shape: Math.random() > 0.7 ? 'heart' : Math.random() > 0.5 ? 'circle' : 'square',
    };
  };

  const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 10, size / 10);
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.bezierCurveTo(-5, -2, -10, 1, -5, 6);
    ctx.bezierCurveTo(-3, 8, 0, 10, 0, 10);
    ctx.bezierCurveTo(0, 10, 3, 8, 5, 6);
    ctx.bezierCurveTo(10, 1, 5, -2, 0, 3);
    ctx.fill();
    ctx.restore();
  };

  const drawConfettiPiece = (ctx: CanvasRenderingContext2D, piece: ConfettiPiece) => {
    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate((piece.rotation * Math.PI) / 180);
    ctx.fillStyle = piece.color;

    switch (piece.shape) {
      case 'circle':
        ctx.beginPath();
        ctx.arc(0, 0, piece.size / 2, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'square':
        ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
        break;
      case 'heart':
        drawHeart(ctx, 0, 0, piece.size);
        break;
    }

    ctx.restore();
  };

  const updateConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Add new confetti pieces occasionally
    if (Math.random() < 0.3 && confettiPieces.current.length < 150) {
      confettiPieces.current.push(createConfettiPiece());
    }

    // Update existing pieces
    confettiPieces.current = confettiPieces.current.filter(piece => {
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.rotation += piece.rotationSpeed;
      piece.vy += 0.1; // gravity

      // Remove pieces that have fallen off screen
      return piece.y < canvas.height + 50 && piece.x > -50 && piece.x < canvas.width + 50;
    });
  };

  const animate = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      console.error('Canvas or context not available in animate');
      return;
    }

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw confetti
    updateConfetti();
    confettiPieces.current.forEach(piece => drawConfettiPiece(ctx, piece));

    if (confettiPieces.current.length > 0) {
      animationRef.current = requestAnimationFrame(animate);
    } else {
      console.log('No more confetti pieces, stopping animation');
    }
  };

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };

  const startConfetti = () => {
    console.log('Starting confetti animation');
    const canvas = canvasRef.current;
    if (!canvas) {
      console.error('Canvas not found when starting confetti');
      return;
    }
    
    // Create initial burst of confetti
    const initialCount = 50;
    confettiPieces.current = [];
    
    for (let i = 0; i < initialCount; i++) {
      confettiPieces.current.push(createConfettiPiece());
    }
    
    console.log('Created', confettiPieces.current.length, 'confetti pieces');
    animate();
  };

  useEffect(() => {
    console.log('Confetti component mounted');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Start confetti after a short delay for dramatic effect
    const timer = setTimeout(() => {
      console.log('Starting confetti timer triggered');
      startConfetti();
    }, 1000);

    // Stop confetti after 15 seconds
    const stopTimer = setTimeout(() => {
      console.log('Stopping confetti after 15 seconds');
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      confettiPieces.current = [];
    }, 15000);

    return () => {
      console.log('Confetti component unmounting');
      window.removeEventListener('resize', resizeCanvas);
      clearTimeout(timer);
      clearTimeout(stopTimer);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
      style={{ zIndex: 50 }}
      data-testid="confetti-canvas"
    />
  );
}