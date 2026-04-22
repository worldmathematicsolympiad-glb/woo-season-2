import { useRef, useEffect } from 'react';

interface Star {
  x: number; y: number; r: number; alpha: number; speed: number;
}

interface OrbitalBody {
  orbitX: number; orbitY: number;
  rx: number; ry: number;
  angle: number; speed: number;
  size: number;
  color: string;
  glow: string;
  hasRing?: boolean;
  ringColor?: string;
  trail: { x: number; y: number }[];
}

export default function SolarSystemBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W;
      canvas.height = H;
    };
    resize();
    window.addEventListener('resize', resize);

    // Stars
    const stars: Star[] = Array.from({ length: 300 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.2,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.003 + 0.001,
    }));

    // Nebula blobs
    const nebulae = [
      { x: 0.15, y: 0.3, r: 220, color: 'rgba(0,100,255,0.06)' },
      { x: 0.85, y: 0.6, r: 280, color: 'rgba(100,0,200,0.06)' },
      { x: 0.5, y: 0.8, r: 200, color: 'rgba(0,200,255,0.04)' },
      { x: 0.7, y: 0.15, r: 180, color: 'rgba(150,0,255,0.05)' },
    ];

    // Orbital bodies (normalized center offset from canvas center)
    const getCenter = () => ({ cx: W * 0.5, cy: H * 0.46 });

    const orbits: OrbitalBody[] = [
      { orbitX: 0, orbitY: 0, rx: 70,  ry: 20,  angle: 0.5,  speed: 0.012, size: 4,  color: '#b0b0b0', glow: 'rgba(176,176,176,0.5)', trail: [] },
      { orbitX: 0, orbitY: 0, rx: 105, ry: 30,  angle: 2.1,  speed: 0.008, size: 6,  color: '#e8cda0', glow: 'rgba(232,205,160,0.5)', trail: [] },
      { orbitX: 0, orbitY: 0, rx: 145, ry: 42,  angle: 4.2,  speed: 0.006, size: 7,  color: '#4488ee', glow: 'rgba(68,136,238,0.5)', trail: [] },
      { orbitX: 0, orbitY: 0, rx: 185, ry: 54,  angle: 1.0,  speed: 0.0045,size: 5,  color: '#cc4411', glow: 'rgba(204,68,17,0.5)', trail: [] },
      { orbitX: 0, orbitY: 0, rx: 245, ry: 70,  angle: 3.5,  speed: 0.003, size: 14, color: '#c88b3a', glow: 'rgba(200,139,58,0.5)', trail: [] },
      { orbitX: 0, orbitY: 0, rx: 305, ry: 88,  angle: 5.8,  speed: 0.002, size: 12, color: '#e4d191', glow: 'rgba(228,209,145,0.5)', hasRing: true, ringColor: 'rgba(200,169,110,0.4)', trail: [] },
      { orbitX: 0, orbitY: 0, rx: 355, ry: 100, angle: 2.4,  speed: 0.0014,size: 9,  color: '#7de8e8', glow: 'rgba(125,232,232,0.5)', trail: [] },
      { orbitX: 0, orbitY: 0, rx: 395, ry: 110, angle: 0.8,  speed: 0.001, size: 8,  color: '#3f54ba', glow: 'rgba(63,84,186,0.5)', trail: [] },
    ];

    // Shooting stars
    interface ShootingStar { x: number; y: number; vx: number; vy: number; alpha: number; len: number; active: boolean; timer: number; }
    const shootingStars: ShootingStar[] = Array.from({ length: 3 }, () => ({
      x: 0, y: 0, vx: 0, vy: 0, alpha: 0, len: 0, active: false, timer: Math.random() * 200,
    }));

    const spawnShootingStar = (s: ShootingStar) => {
      s.x = Math.random() * W * 0.5;
      s.y = Math.random() * H * 0.4;
      const angle = Math.PI / 6 + Math.random() * Math.PI / 6;
      const speed = 8 + Math.random() * 8;
      s.vx = Math.cos(angle) * speed;
      s.vy = Math.sin(angle) * speed;
      s.alpha = 1;
      s.len = 60 + Math.random() * 80;
      s.active = true;
    };

    let frame = 0;

    const draw = () => {
      frame++;
      const { cx, cy } = getCenter();

      // Background
      ctx.fillStyle = '#000005';
      ctx.fillRect(0, 0, W, H);

      // Nebula glows
      nebulae.forEach(n => {
        const grd = ctx.createRadialGradient(n.x * W, n.y * H, 0, n.x * W, n.y * H, n.r);
        grd.addColorStop(0, n.color);
        grd.addColorStop(1, 'transparent');
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
      });

      // Stars
      stars.forEach(s => {
        const pulse = Math.sin(frame * s.speed * 8 + s.x) * 0.25;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha + pulse})`;
        ctx.fill();
      });

      // Orbit rings (ellipses)
      orbits.forEach(o => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = 'rgba(0,240,255,0.1)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.ellipse(0, 0, o.rx, o.ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Sun
      const sunGrd = ctx.createRadialGradient(cx, cy, 0, cx, cy, 22);
      sunGrd.addColorStop(0, '#fff8aa');
      sunGrd.addColorStop(0.3, '#ffaa00');
      sunGrd.addColorStop(0.7, '#ff5500');
      sunGrd.addColorStop(1, 'transparent');
      ctx.fillStyle = sunGrd;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fill();

      // Sun corona pulse
      const coronaR = 30 + Math.sin(frame * 0.04) * 5;
      const coronaGrd = ctx.createRadialGradient(cx, cy, 15, cx, cy, coronaR);
      coronaGrd.addColorStop(0, 'rgba(255,150,0,0.3)');
      coronaGrd.addColorStop(1, 'transparent');
      ctx.fillStyle = coronaGrd;
      ctx.beginPath();
      ctx.arc(cx, cy, coronaR, 0, Math.PI * 2);
      ctx.fill();

      // Planets
      orbits.forEach(o => {
        o.angle += o.speed;
        const px = cx + Math.cos(o.angle) * o.rx;
        const py = cy + Math.sin(o.angle) * o.ry;

        // Trail
        o.trail.unshift({ x: px, y: py });
        if (o.trail.length > 18) o.trail.pop();
        o.trail.forEach((pt, i) => {
          const alpha = (1 - i / o.trail.length) * 0.3;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, o.size * (1 - i / o.trail.length) * 0.5, 0, Math.PI * 2);
          ctx.fillStyle = o.glow.replace('0.5', String(alpha));
          ctx.fill();
        });

        // Ring (Saturn)
        if (o.hasRing && o.ringColor) {
          ctx.save();
          ctx.translate(px, py);
          ctx.scale(1, 0.35);
          ctx.beginPath();
          ctx.ellipse(0, 0, o.size * 2.2, o.size * 2.2, 0, 0, Math.PI * 2);
          ctx.strokeStyle = o.ringColor;
          ctx.lineWidth = o.size * 0.5;
          ctx.stroke();
          ctx.restore();
        }

        // Glow
        const grd = ctx.createRadialGradient(px, py, 0, px, py, o.size * 2.5);
        grd.addColorStop(0, o.glow);
        grd.addColorStop(1, 'transparent');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(px, py, o.size * 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Planet body
        const pGrd = ctx.createRadialGradient(px - o.size * 0.3, py - o.size * 0.3, 0, px, py, o.size);
        pGrd.addColorStop(0, lightenColor(o.color, 60));
        pGrd.addColorStop(1, o.color);
        ctx.fillStyle = pGrd;
        ctx.beginPath();
        ctx.arc(px, py, o.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Shooting stars
      shootingStars.forEach(s => {
        if (!s.active) {
          s.timer--;
          if (s.timer <= 0) {
            spawnShootingStar(s);
            s.timer = 180 + Math.random() * 300;
          }
        } else {
          s.x += s.vx;
          s.y += s.vy;
          s.alpha -= 0.022;
          if (s.alpha <= 0 || s.x > W || s.y > H) {
            s.active = false;
          }
          const grd = ctx.createLinearGradient(
            s.x, s.y,
            s.x - s.vx * (s.len / (Math.hypot(s.vx, s.vy))),
            s.y - s.vy * (s.len / (Math.hypot(s.vx, s.vy)))
          );
          grd.addColorStop(0, `rgba(0,240,255,${s.alpha})`);
          grd.addColorStop(1, 'transparent');
          ctx.save();
          ctx.strokeStyle = grd;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(
            s.x - s.vx * (s.len / Math.hypot(s.vx, s.vy)),
            s.y - s.vy * (s.len / Math.hypot(s.vx, s.vy))
          );
          ctx.stroke();
          ctx.restore();
        }
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0" style={{ background: '#000005' }}>
      <canvas
        ref={canvasRef}
        style={{ display: 'block', width: '100%', height: '100%' }}
      />
    </div>
  );
}

function lightenColor(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, (num >> 16) + amount);
  const g = Math.min(255, ((num >> 8) & 0xff) + amount);
  const b = Math.min(255, (num & 0xff) + amount);
  return `rgb(${r},${g},${b})`;
}
