import React, { useEffect, useRef } from 'react';
import '../styles/data-rain.css';

/**
 * KV GOLD — Atmospheric Golden DataRain Particle Experience
 * 
 * Elegant, streaming champagne-gold and antique-gold particles floating through
 * deep royal burgundy space, creating a prestigious aura behind the central paper invitation.
 * 
 * ZERO-RESET ARCHITECTURE:
 * - Single continuous RAF loop initialized once on mount
 * - Particle state preserved across all React re-renders, hover states, and prop updates
 * - Dynamic props read per-frame via ref without triggering effect teardown
 * - Resize handles proportional particle repositioning with zero canvas flashing
 * - Monotonic performance.now() delta-time clamping
 * - Background tab pause with zero time-jump upon return
 * - DPR-capped rendering (1.5) for flawless 60/120 FPS performance
 */

export const KV_GOLD_PALETTE = {
  primary: '#E7C875',         // Champagne gold
  secondary: '#B58A3A',       // Antique gold
  highlight: '#FFE6A3',       // Warm pale gold
  core: '#FFF2D0',            // Soft warm ivory
  background: '#18050B',      // Deep burgundy
  secondaryBackground: '#0D0307' // Near-black burgundy
};

// Helper: Hex color to RGB tuple [r, g, b]
function hexToRgb(hex) {
  if (!hex || typeof hex !== 'string') return [231, 200, 117];
  const clean = hex.replace('#', '');
  const bigint = parseInt(clean, 16);
  if (clean.length === 3) {
    const r = ((bigint >> 8) & 0xf) * 17;
    const g = ((bigint >> 4) & 0xf) * 17;
    const b = (bigint & 0xf) * 17;
    return [r, g, b];
  }
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
}

function DataRainComponent({
  palette = KV_GOLD_PALETTE,
  particleCount = 650,
  speed = 0.65,
  fullscreen = true,
  className = '',
  bloom = true,
  vignette = true,
  grain = true,
  centerAttenuation = true,
  interactive = true,
  active = true,
  style = {}
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const bloomCanvasRef = useRef(null);

  // Persistent simulation state in refs — immune to component re-renders
  const particlesRef = useRef([]);
  const animFrameRef = useRef(null);
  const renderRef = useRef(null);
  const isRunningRef = useRef(true);
  const isPausedRef = useRef(false);
  const lastTimeRef = useRef(0);
  const dimensionsRef = useRef({ width: 0, height: 0, dpr: 1 });

  // Store latest dynamic props in ref so RAF loop reads them without effect restarts
  const propsRef = useRef({
    palette,
    particleCount,
    speed,
    centerAttenuation,
    interactive,
    active
  });

  // Keep propsRef in sync with every render
  useEffect(() => {
    propsRef.current = {
      palette,
      particleCount,
      speed,
      centerAttenuation,
      interactive,
      active
    };
    if (!active && animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    } else if (active && !animFrameRef.current && isRunningRef.current && !isPausedRef.current && renderRef.current) {
      lastTimeRef.current = performance.now();
      animFrameRef.current = requestAnimationFrame(renderRef.current);
    }
  }, [active, palette, particleCount, speed, centerAttenuation, interactive]);

  // Single mount effect — initializes canvas and starts the lifelong animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const bloomCanvas = bloomCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    const bloomCtx = bloomCanvas ? bloomCanvas.getContext('2d', { alpha: true }) : null;
    if (!ctx) return;

    let { width, height, dpr } = dimensionsRef.current;
    const mouse = { x: -1000, y: -1000, vx: 0, vy: 0, targetX: -1000, targetY: -1000 };

    // Reduced motion accessibility
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Initialize or adjust particle pool without throwing away existing particles
    const syncParticles = (w, h, targetCount) => {
      const current = particlesRef.current;
      const count = Math.max(250, Math.min(targetCount, 950));

      // If pool is empty, generate initial set
      if (current.length === 0) {
        for (let i = 0; i < count; i++) {
          const z = 0.3 + Math.random() * 0.7;
          current.push({
            x: Math.random() * w,
            y: Math.random() * h,
            z,
            baseSpeed: (0.7 + Math.random() * 1.5) * z,
            trailLen: (16 + Math.random() * 40) * z,
            radius: (0.75 + Math.random() * 1.4) * z,
            opacity: 0.35 + Math.random() * 0.6,
            swaySpeed: 0.4 + Math.random() * 0.8,
            swayAmp: (0.3 + Math.random() * 0.8) * z,
            phase: Math.random() * Math.PI * 2,
            driftX: 0,
            driftY: 0,
            tier: Math.random()
          });
        }
      } else if (current.length < count) {
        // Add additional particles seamlessly
        const diff = count - current.length;
        for (let i = 0; i < diff; i++) {
          const z = 0.3 + Math.random() * 0.7;
          current.push({
            x: Math.random() * w,
            y: Math.random() * h,
            z,
            baseSpeed: (0.7 + Math.random() * 1.5) * z,
            trailLen: (16 + Math.random() * 40) * z,
            radius: (0.75 + Math.random() * 1.4) * z,
            opacity: 0.35 + Math.random() * 0.6,
            swaySpeed: 0.4 + Math.random() * 0.8,
            swayAmp: (0.3 + Math.random() * 0.8) * z,
            phase: Math.random() * Math.PI * 2,
            driftX: 0,
            driftY: 0,
            tier: Math.random()
          });
        }
      } else if (current.length > count) {
        current.length = count;
      }
    };

    // Canvas resize handler with micro-resize filtering & particle re-scaling
    const handleResize = () => {
      const container = containerRef.current || (fullscreen ? document.body : canvas.parentElement);
      if (!container) return;

      const rect = fullscreen
        ? { width: window.innerWidth, height: window.innerHeight }
        : container.getBoundingClientRect();

      const newW = Math.max(300, Math.floor(rect.width));
      const newH = Math.max(300, Math.floor(rect.height));
      const newDpr = Math.min(window.devicePixelRatio || 1, 1.5);

      // Micro-resize filter: ignore sub-pixel / address bar height fluctuations if already matched
      if (newW === width && newH === height && newDpr === dpr) {
        return;
      }

      const prevW = width || newW;
      const prevH = height || newH;

      width = newW;
      height = newH;
      dpr = newDpr;
      dimensionsRef.current = { width, height, dpr };

      // Set canvas physical buffer dimensions
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      // Bloom canvas buffer
      if (bloomCanvas && bloomCtx) {
        const bloomDpr = Math.min(dpr, 1.0) * 0.5;
        bloomCanvas.width = Math.floor(width * bloomDpr);
        bloomCanvas.height = Math.floor(height * bloomDpr);
        bloomCanvas.style.width = `${width}px`;
        bloomCanvas.style.height = `${height}px`;

        bloomCtx.setTransform(1, 0, 0, 1, 0, 0);
        bloomCtx.scale(bloomDpr, bloomDpr);
      }

      // Sync and proportionally reposition particles without teleporting
      syncParticles(width, height, propsRef.current.particleCount);

      if (prevW !== width || prevH !== height) {
        const scaleX = width / prevW;
        const scaleY = height / prevH;
        particlesRef.current.forEach(p => {
          p.x = p.x * scaleX;
          p.y = p.y * scaleY;
          if (p.x > width) p.x = Math.random() * width;
          if (p.y > height) p.y = Math.random() * height;
        });
      }
    };

    handleResize();

    // Mouse Tracking (Passive cursor listener)
    const handlePointerMove = (e) => {
      if (!propsRef.current.interactive) return;
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handlePointerLeave = () => {
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    // Visibility Listener: Seamless pause & resume without time jumps
    const handleVisibilityChange = () => {
      if (document.hidden) {
        isPausedRef.current = true;
        if (animFrameRef.current) {
          cancelAnimationFrame(animFrameRef.current);
          animFrameRef.current = null;
        }
      } else {
        if (isPausedRef.current) {
          isPausedRef.current = false;
          lastTimeRef.current = performance.now();
          renderRef.current = render;
    animFrameRef.current = requestAnimationFrame(render);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', handleResize, { passive: true });

    // Palette color caching helper
    let cachedPalette = null;
    let rgbPrimary = '231,200,117';
    let rgbSecondary = '181,138,58';
    let rgbHighlight = '255,230,163';
    let rgbCore = '255,242,208';

    const updateColorCache = (pal) => {
      if (pal === cachedPalette) return;
      cachedPalette = pal;
      rgbPrimary = hexToRgb(pal.primary || KV_GOLD_PALETTE.primary).join(',');
      rgbSecondary = hexToRgb(pal.secondary || KV_GOLD_PALETTE.secondary).join(',');
      rgbHighlight = hexToRgb(pal.highlight || KV_GOLD_PALETTE.highlight).join(',');
      rgbCore = hexToRgb(pal.core || KV_GOLD_PALETTE.core).join(',');
    };

    lastTimeRef.current = performance.now();
    isRunningRef.current = true;

    // Lifelong Simulation & Rendering Loop
    const render = (currentTime) => {
      if (!isRunningRef.current || isPausedRef.current) return;
      if (!propsRef.current.active) {
        animFrameRef.current = null;
        return;
      }

      const dt = Math.min(33, Math.max(1, currentTime - lastTimeRef.current));
      lastTimeRef.current = currentTime;
      const dtFactor = dt / 16.667;

      const currentProps = propsRef.current;
      updateColorCache(currentProps.palette);

      const effectiveSpeed = prefersReducedMotion ? 0.04 : currentProps.speed;
      const particles = particlesRef.current;

      const cx = width / 2;
      const cy = height / 2;

      // Soft mouse interpolation
      if (currentProps.interactive && mouse.targetX > -500) {
        mouse.x += (mouse.targetX - mouse.x) * 0.1;
        mouse.y += (mouse.targetY - mouse.y) * 0.1;
      } else {
        mouse.x = -1000;
        mouse.y = -1000;
      }

      // Clear main canvas
      ctx.clearRect(0, 0, width, height);
      if (bloomCtx) {
        bloomCtx.clearRect(0, 0, width, height);
      }

      // Calm zone radius: protects foreground paper invitation contrast
      const calmRadius = Math.min(width, height) * 0.32;
      const calmRadiusSq = calmRadius * calmRadius;

      // Render each particle in pool
      const len = particles.length;
      for (let i = 0; i < len; i++) {
        const p = particles[i];

        // 1. Physics update — continuous vertical flow
        p.y += (p.baseSpeed * effectiveSpeed * 1.5 + p.driftY) * dtFactor;

        // Subtle horizontal sway
        const sway = Math.sin(currentTime * 0.001 * p.swaySpeed + p.phase) * p.swayAmp;
        p.x += (sway + p.driftX) * dtFactor;

        // Decay external drift
        p.driftX *= 0.94;
        p.driftY *= 0.94;

        // 2. Gentle cursor interaction (soft luxury repulsion)
        if (currentProps.interactive && mouse.x > -500) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mDistSq = mdx * mdx + mdy * mdy;
          const interactRadius = 140;

          if (mDistSq < interactRadius * interactRadius && mDistSq > 1) {
            const mDist = Math.sqrt(mDistSq);
            const force = (1 - mDist / interactRadius) * 0.7 * p.z;
            p.driftX += (mdx / mDist) * force * 0.5;
            p.driftY += (mdy / mDist) * force * 0.2;
          }
        }

        // 3. Viewport boundary wrap-around
        if (p.y > height + p.trailLen) {
          p.y = -p.trailLen - Math.random() * 40;
          p.x = Math.random() * width;
          p.driftX = 0;
          p.driftY = 0;
        } else if (p.y < -p.trailLen - 50) {
          p.y = height + p.trailLen;
        }

        if (p.x < -20) {
          p.x = width + 20;
        } else if (p.x > width + 20) {
          p.x = -20;
        }

        // 4. Calculate Centre Attenuation (Protects paper contrast)
        let alpha = p.opacity;
        if (currentProps.centerAttenuation) {
          const dx = p.x - cx;
          const dy = (p.y - cy) * 1.25;
          const distSq = dx * dx + dy * dy;

          if (distSq < calmRadiusSq) {
            const dist = Math.sqrt(distSq);
            const norm = dist / calmRadius;
            const factor = Math.max(0.12, norm * norm * (3 - 2 * norm));
            alpha *= factor;
          }
        }

        if (alpha < 0.02) continue;

        // 5. Draw Particle Trail
        const tailX = p.x - sway * 0.3;
        const tailY = p.y - p.trailLen;

        const grad = ctx.createLinearGradient(tailX, tailY, p.x, p.y);
        grad.addColorStop(0, `rgba(${rgbSecondary}, 0)`);
        grad.addColorStop(0.55, `rgba(${rgbPrimary}, ${alpha * 0.4})`);
        grad.addColorStop(0.85, `rgba(${rgbHighlight}, ${alpha * 0.8})`);
        grad.addColorStop(1, `rgba(${rgbCore}, ${alpha})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(0.8, p.radius * 1.15);
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        // 6. Draw Glowing Particle Head
        ctx.fillStyle = `rgba(${rgbCore}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // 7. Foreground Highlight Aura & Bloom Layer
        if (p.z > 0.8 && alpha > 0.3) {
          ctx.fillStyle = `rgba(${rgbHighlight}, ${alpha * 0.25})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
          ctx.fill();

          if (bloomCtx) {
            bloomCtx.fillStyle = `rgba(${rgbHighlight}, ${alpha * 0.75})`;
            bloomCtx.beginPath();
            bloomCtx.arc(p.x, p.y, p.radius * 2.6, 0, Math.PI * 2);
            bloomCtx.fill();
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    renderRef.current = render;
    animFrameRef.current = requestAnimationFrame(render);

    // Lifelong cleanup when opening experience is completely unmounted
    return () => {
      isRunningRef.current = false;
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [fullscreen, bloom]);

  return (
    <div
      ref={containerRef}
      className={`dr-root ${fullscreen ? 'dr-fullscreen' : ''} ${className}`}
      style={style}
      aria-hidden="true"
    >
      {/* Canvas 1: Main High-Performance Particle Engine */}
      <canvas ref={canvasRef} className="dr-main" />

      {/* Canvas 2: Ambient Gold Luminescence / Bloom Layer */}
      {bloom && <canvas ref={bloomCanvasRef} className="dr-bloom" />}

      {/* Layer 3: Contrast Preserving Luxury Vignette */}
      {vignette && <div className="dr-vignette" aria-hidden="true" />}

      {/* Layer 4: Micro Physical Texture Grain */}
      {grain && <div className="dr-grain" aria-hidden="true" />}
    </div>
  );
}

// Wrap in React.memo to prevent unnecessary virtual DOM diffing
export default React.memo(DataRainComponent);
