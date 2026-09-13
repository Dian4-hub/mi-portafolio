"use client";

import { useEffect, useRef } from "react";

export default function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    interface Building {
      xRatio: number;
      wRatio: number;
      hRatio: number;
      layer: number;
      hasAntenna: boolean;
      antennaHeight: number;
      windowDensity: number;
      seed: number;
    }

    interface GridCellInfo {
      inside: boolean;
      layer: number;
      isEdge: boolean;
      isWindow: boolean;
      windowId: number;
      isBeacon: boolean;
    }

    const buildings: Building[] = [];
    let gridMatrix: GridCellInfo[][] = [];

    const generateSkyline = () => {
      buildings.length = 0;

      const numBg = 16;
      for (let i = 0; i < numBg; i++) {
        buildings.push({
          xRatio: (i / numBg) * 1.1 - 0.05 + (Math.random() * 0.03 - 0.015),
          wRatio: 0.045 + Math.random() * 0.05,
          hRatio: 0.35 + Math.random() * 0.42,
          layer: 1,
          hasAntenna: Math.random() < 0.65,
          antennaHeight: 25 + Math.random() * 40,
          windowDensity: 0.55,
          seed: i * 137,
        });
      }

      const numMid = 12;
      for (let i = 0; i < numMid; i++) {
        buildings.push({
          xRatio: (i / numMid) * 1.05 - 0.02 + (Math.random() * 0.04 - 0.02),
          wRatio: 0.065 + Math.random() * 0.08,
          hRatio: 0.22 + Math.random() * 0.35,
          layer: 2,
          hasAntenna: Math.random() < 0.45,
          antennaHeight: 15 + Math.random() * 25,
          windowDensity: 0.7,
          seed: i * 251,
        });
      }

      const numFg = 8;
      for (let i = 0; i < numFg; i++) {
        buildings.push({
          xRatio: (i / numFg) * 1.0 + (Math.random() * 0.05 - 0.025),
          wRatio: 0.085 + Math.random() * 0.1,
          hRatio: 0.12 + Math.random() * 0.22,
          layer: 3,
          hasAntenna: false,
          antennaHeight: 0,
          windowDensity: 0.85,
          seed: i * 389,
        });
      }

      buildings.sort((a, b) => a.layer - b.layer);
    };

    generateSkyline();

    const numStars = 60;
    const stars: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      alpha: number;
      alphaSpeed: number;
    }> = [];

    const getBuildingInfoAtPoint = (x: number, y: number, screenW: number, screenH: number): GridCellInfo => {
      const groundY = screenH;
      for (let i = buildings.length - 1; i >= 0; i--) {
        const b = buildings[i];
        const bLeft = b.xRatio * screenW;
        const bRight = bLeft + b.wRatio * screenW;
        const bTop = groundY - b.hRatio * screenH;

        if (x >= bLeft && x <= bRight && y >= bTop && y <= groundY) {
          const relX = (x - bLeft) / (bRight - bLeft);
          const relY = (y - bTop) / (groundY - bTop);

          const colIndex = Math.floor(relX * 14);
          const rowIndex = Math.floor(relY * 28);
          const isWindowSpace = (colIndex % 2 === 1) && (rowIndex % 2 === 1);

          return {
            inside: true,
            layer: b.layer,
            isEdge: x - bLeft < 3 || bRight - x < 3 || y - bTop < 3,
            isWindow: isWindowSpace && (Math.sin(colIndex * 19 + rowIndex * 41 + b.seed) > (1 - b.windowDensity)),
            windowId: colIndex * 100 + rowIndex + b.seed,
            isBeacon: false,
          };
        }

        if (b.hasAntenna) {
          const antennaX = bLeft + (bRight - bLeft) / 2;
          const antennaTop = bTop - b.antennaHeight;
          if (Math.abs(x - antennaX) < 2.5 && y >= antennaTop && y <= bTop) {
            return {
              inside: true,
              layer: b.layer,
              isEdge: true,
              isWindow: false,
              windowId: 9999,
              isBeacon: y - antennaTop < 4,
            };
          }
        }
      }
      return { inside: false, layer: 0, isEdge: false, isWindow: false, windowId: 0, isBeacon: false };
    };

    const precomputeGrid = (w: number, h: number, spacing: number) => {
      const cols = Math.floor(w / spacing) + 2;
      const rows = Math.floor(h / spacing) + 2;
      gridMatrix = [];

      for (let c = 0; c < cols; c++) {
        gridMatrix[c] = [];
        for (let r = 0; r < rows; r++) {
          const baseX = c * spacing;
          const baseY = r * spacing;
          gridMatrix[c][r] = getBuildingInfoAtPoint(baseX, baseY, w, h);
        }
      }
    };

    const initStars = (w: number, h: number) => {
      stars.length = 0;
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * (h * 0.65),
          size: Math.random() < 0.25 ? 2.0 : 1.2,
          speedY: -0.1 - Math.random() * 0.25,
          alpha: Math.random() * 0.7 + 0.2,
          alphaSpeed: (Math.random() * 0.015 + 0.005) * (Math.random() < 0.5 ? 1 : -1),
        });
      }
    };

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);

      const spacing = width < 768 ? 14 : 12;
      precomputeGrid(width, height, spacing);
      initStars(width, height);
    };

    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const startTime = Date.now();

    const render = () => {
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Deep space base background
      const baseGradient = ctx.createLinearGradient(0, 0, width, height);
      baseGradient.addColorStop(0, "#040812");
      baseGradient.addColorStop(0.6, "#0B1220");
      baseGradient.addColorStop(1, "#060E1D");
      ctx.fillStyle = baseGradient;
      ctx.fillRect(0, 0, width, height);

      const time = prefersReducedMotion ? 0 : (Date.now() - startTime) * 0.001;

      // Ambient radial glow
      const ambientGlow = ctx.createRadialGradient(
        width / 2,
        height * 0.65,
        0,
        width / 2,
        height * 0.65,
        Math.max(width, height) * 0.5
      );
      ambientGlow.addColorStop(0, "rgba(37, 99, 235, 0.16)");
      ambientGlow.addColorStop(0.5, "rgba(56, 189, 248, 0.04)");
      ambientGlow.addColorStop(1, "rgba(4, 8, 18, 0)");
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      // Stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        if (!prefersReducedMotion) {
          star.y += star.speedY;
          star.alpha += star.alphaSpeed;

          if (star.alpha > 0.85 || star.alpha < 0.15) star.alphaSpeed = -star.alphaSpeed;
          if (star.y < 0) {
            star.y = height * 0.65;
            star.x = Math.random() * width;
          }
        }
        ctx.fillStyle = `rgba(186, 230, 253, ${Math.max(0.1, star.alpha).toFixed(2)})`;
        ctx.fillRect(star.x, star.y, star.size, star.size);
      }

      // Pre-calculated Grid Loop
      const isMobile = width < 768;
      const spacing = isMobile ? 14 : 12;
      const cols = gridMatrix.length;
      const rows = gridMatrix[0]?.length || 0;

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const isMouseActive = mouseRef.current.active && mx > 0;

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const bInfo = gridMatrix[c]?.[r];
          if (!bInfo) continue;

          const baseX = c * spacing;
          const baseY = r * spacing;

          const waveX = Math.sin(baseX * 0.01 + time * 1.2) * 3;
          const waveY = Math.cos(baseY * 0.01 + time * 1.0) * 3;

          let mouseDistRatio = 0;
          let mouseForceX = 0;
          let mouseForceY = 0;

          if (isMouseActive) {
            const mdx = baseX - mx;
            const mdy = baseY - my;
            const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
            const maxMouseDist = 160;

            if (mdist < maxMouseDist) {
              const force = (1 - mdist / maxMouseDist);
              mouseDistRatio = force;
              const angle = Math.atan2(mdy, mdx);
              mouseForceX = Math.cos(angle) * force * 16;
              mouseForceY = Math.sin(angle) * force * 16;
            }
          }

          const px = baseX + waveX + mouseForceX;
          const py = baseY + waveY + mouseForceY;

          if (bInfo.inside) {
            const pSize = isMobile ? 1.4 : 1.8 + (mouseDistRatio > 0 ? mouseDistRatio * 1.5 : 0);
            let opacity = 0.12 + bInfo.layer * 0.09;
            let fillStyle = `rgba(37, 99, 235, ${opacity.toFixed(2)})`;

            if (bInfo.isBeacon) {
              const flash = Math.sin(time * 6 + bInfo.windowId) > 0 ? 0.95 : 0.2;
              fillStyle = `rgba(56, 189, 248, ${flash})`;
            } else if (bInfo.isWindow) {
              const blink = Math.sin(time * 0.8 + bInfo.windowId) * 0.35 + 0.65;
              opacity = (0.35 + mouseDistRatio * 0.5) * blink;
              fillStyle = `rgba(56, 189, 248, ${opacity.toFixed(2)})`;
            } else if (bInfo.isEdge) {
              opacity = 0.32 + mouseDistRatio * 0.45;
              fillStyle = `rgba(96, 165, 250, ${opacity.toFixed(2)})`;
            } else if (mouseDistRatio > 0) {
              opacity = Math.min(0.85, 0.2 + mouseDistRatio * 0.65);
              fillStyle = `rgba(56, 189, 248, ${opacity.toFixed(2)})`;
            }

            ctx.fillStyle = fillStyle;
            ctx.fillRect(px - pSize / 2, py - pSize / 2, pSize, pSize);
          } else {
            const skyIntensity = Math.sin(baseX * 0.012 + baseY * 0.012 + time * 1.4);
            if (skyIntensity > 0.4 || mouseDistRatio > 0.1) {
              let skyOpacity = 0.04 + (skyIntensity > 0.65 ? 0.12 : 0.04);
              if (mouseDistRatio > 0) {
                skyOpacity = Math.min(0.8, skyOpacity + mouseDistRatio * 0.45);
              }

              const skySize = 1.2 + (mouseDistRatio > 0 ? mouseDistRatio * 1.5 : 0);
              const fillStyle = mouseDistRatio > 0.3 
                ? `rgba(224, 242, 254, ${skyOpacity.toFixed(2)})`
                : `rgba(37, 99, 235, ${skyOpacity.toFixed(2)})`;

              ctx.fillStyle = fillStyle;
              ctx.fillRect(px - skySize / 2, py - skySize / 2, skySize, skySize);
            }
          }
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
