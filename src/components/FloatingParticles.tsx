import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number;
  type: "dot" | "bracket" | "binary";
  text?: string;
}

const FloatingParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const brackets = ["{", "}", "<", ">", "(", ")", "[", "]", ";", "//", "=>"];
    const binaries = ["0", "1", "01", "10", "11", "00"];

    const particles: Particle[] = Array.from({ length: 50 }, () => {
      const type = Math.random() > 0.6 ? (Math.random() > 0.5 ? "bracket" : "binary") : "dot";
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: type === "dot" ? Math.random() * 2 + 1 : 10,
        opacity: Math.random() * 0.3 + 0.1,
        hue: Math.random() > 0.5 ? 270 : 200,
        type,
        text: type === "bracket"
          ? brackets[Math.floor(Math.random() * brackets.length)]
          : binaries[Math.floor(Math.random() * binaries.length)],
      };
    });

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        if (p.type === "dot") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${p.opacity})`;
          ctx.fill();
        } else {
          ctx.font = `${p.size}px "JetBrains Mono", monospace`;
          ctx.fillStyle = `hsla(${p.hue}, 100%, 65%, ${p.opacity})`;
          ctx.fillText(p.text || "", p.x, p.y);
        }
      });

      // Draw connections between nearby dots
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          if (particles[i].type !== "dot" || particles[j].type !== "dot") continue;
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `hsla(270, 100%, 65%, ${0.05 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default FloatingParticles;
