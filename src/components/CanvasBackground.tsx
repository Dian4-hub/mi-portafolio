"use client";

import { useEffect, useRef } from "react";

export default function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Check accessibility settings for reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let devicePixelRatio = 1;
    let gridSpacing = 32;

    const resize = () => {
      devicePixelRatio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;

      // Adjust density for mobile devices
      if (width < 768) {
        gridSpacing = 48; // Less dense grid on mobile
      } else {
        gridSpacing = 32;
      }

      canvas.width = width * devicePixelRatio;
      canvas.height = height * devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(devicePixelRatio, devicePixelRatio);
    };

    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Animation Loop
    const startTime = Date.now();
    const duration = 10000; // 10 seconds for one complete radial sweep loop

    const render = () => {
      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Background gradient (very dark blue #0B1220)
      ctx.fillStyle = "#0B1220";
      ctx.fillRect(0, 0, width, height);

      // Ambient center glow that blends with portfolio theme
      const cx = width / 2;
      const cy = height / 2;
      const glowRadius = Math.max(width, height) * 0.4;
      const ambientGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowRadius);
      // Subtle primary/secondary blue glows
      ambientGlow.addColorStop(0, "rgba(37, 99, 235, 0.08)");
      ambientGlow.addColorStop(0.5, "rgba(56, 189, 248, 0.03)");
      ambientGlow.addColorStop(1, "rgba(11, 18, 32, 0)");
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      const elapsed = Date.now() - startTime;
      const progress = prefersReducedMotion ? 0 : (elapsed % duration) / duration;

      // Max diagonal distance from center
      const maxDistance = Math.sqrt(cx * cx + cy * cy);
      // Wave front travels from center outwards with smooth easing
      // Easing: easeInOutQuad for smooth acceleration/deceleration
      const easedProgress = progress < 0.5 
        ? 2 * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      
      // Let the wave sweep slightly past the screen bounds for a clean loop
      const waveRadius = easedProgress * maxDistance * 1.25; 
      const waveWidth = 350; // Width/thickness of the energy wave tail
      const mouseRadius = 150; // Interaction radius for the mouse cursor

      // Draw grid
      const cols = Math.ceil(width / gridSpacing);
      const rows = Math.ceil(height / gridSpacing);

      // Offset to keep grid centered
      const startX = (width - cols * gridSpacing) / 2 + gridSpacing / 2;
      const startY = (height - rows * gridSpacing) / 2 + gridSpacing / 2;

      for (let c = 0; c < cols + 1; c++) {
        for (let r = 0; r < rows + 1; r++) {
          const x = startX + c * gridSpacing;
          const y = startY + r * gridSpacing;

          if (x < 0 || x > width || y < 0 || y > height) continue;

          // Distance to center
          const dx = x - cx;
          const dy = y - cy;
          const distToCenter = Math.sqrt(dx * dx + dy * dy);

          // Calculate energy wave intensity
          let waveIntensity = 0;
          if (!prefersReducedMotion && waveRadius > 0) {
            const distanceDiff = distToCenter - waveRadius;
            
            if (distanceDiff < 0 && distanceDiff > -waveWidth) {
              // Point is behind wavefront (decaying trailing edge of energy)
              waveIntensity = Math.pow(1 + distanceDiff / waveWidth, 2);
            } else if (distanceDiff >= 0 && distanceDiff < 60) {
              // Point is just ahead of wavefront (sharp leading edge of energy)
              waveIntensity = Math.pow(1 - distanceDiff / 60, 2);
            }
          }

          // Calculate mouse interaction intensity
          let mouseIntensity = 0;
          if (mouseRef.current.active) {
            const mdx = x - mouseRef.current.x;
            const mdy = y - mouseRef.current.y;
            const distToMouse = Math.sqrt(mdx * mdx + mdy * mdy);

            if (distToMouse < mouseRadius) {
              mouseIntensity = Math.pow(1 - distToMouse / mouseRadius, 1.5) * 0.15;
            }
          }

          // Determine final opacity and color
          const baseOpacity = 0.04;
          const maxWaveOpacity = 0.22;
          
          const opacity = Math.min(
            0.6,
            baseOpacity + waveIntensity * maxWaveOpacity + mouseIntensity
          );

          // Dynamic colors: shift from deep blue (static) to bright cyan-blue (activated)
          let colorString;
          if (waveIntensity > 0.05 || mouseIntensity > 0.02) {
            // Blending primary blue (#2563EB) and secondary cyan (#38BDF8)
            const mixRatio = Math.min(1, waveIntensity + mouseIntensity * 2);
            const r = Math.round(37 + (56 - 37) * mixRatio);
            const g = Math.round(99 + (189 - 99) * mixRatio);
            const b = Math.round(235 + (248 - 235) * mixRatio);
            colorString = `rgba(${r}, ${g}, ${b}, ${opacity})`;
          } else {
            // Default static color (royal blue #2563EB at very low opacity)
            colorString = `rgba(37, 99, 235, ${opacity})`;
          }

          ctx.fillStyle = colorString;
          
          // Draw pixel square
          const size = width < 768 ? 1.5 : 2; // Slightly smaller pixels on mobile
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none"
    />
  );
}
