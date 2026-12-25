"use client";

import { useEffect, useRef } from "react";

export default function MagicRings() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let animationFrame = 0;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * pixelRatio));
      canvas.height = Math.max(1, Math.round(height * pixelRatio));
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (motionPreference.matches) draw(0);
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      if (!width || !height) return;

      const elapsed = time * 0.00015;
      const unit = Math.min(width, height);
      const clusters = [
        { x: 0.16, y: 0.2, scale: 0.72 },
        { x: 0.84, y: 0.48, scale: 1 },
        { x: 0.3, y: 0.82, scale: 0.78 },
      ];

      clusters.forEach((cluster, clusterIndex) => {
        const centerX = width * cluster.x;
        const centerY = height * cluster.y;
        const baseRadius = unit * 0.2 * cluster.scale;
        const glow = context.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          baseRadius * 2.8,
        );
        glow.addColorStop(0, "rgba(22, 137, 190, 0.08)");
        glow.addColorStop(0.58, "rgba(244, 123, 50, 0.025)");
        glow.addColorStop(1, "rgba(12, 17, 22, 0)");
        context.fillStyle = glow;
        context.beginPath();
        context.arc(centerX, centerY, baseRadius * 2.8, 0, Math.PI * 2);
        context.fill();

        for (let index = 0; index < 6; index += 1) {
          const phase = elapsed + index * 0.37 + clusterIndex * 0.6;
          const radius = baseRadius * (0.55 + index * 0.19);
          const radiusX = radius * (1.28 + Math.sin(phase) * 0.025);
          const radiusY = radius * (0.64 + Math.cos(phase) * 0.025);
          const angle = phase * (index % 2 === 0 ? 0.32 : -0.24);
          const color =
            (index + clusterIndex) % 3 === 0 ? "244, 123, 50" : "57, 169, 232";

          context.save();
          context.translate(centerX, centerY);
          context.rotate(angle);
          context.beginPath();
          context.ellipse(0, 0, radiusX, radiusY, 0, 0, Math.PI * 2);
          context.strokeStyle = `rgba(${color}, ${0.12 + (index % 2) * 0.035})`;
          context.lineWidth = index % 3 === 0 ? 1.2 : 0.8;
          context.setLineDash(index % 2 === 0 ? [] : [2, 8]);
          context.lineDashOffset = -phase * 28;
          context.stroke();

          const orbitAngle = phase * (index % 2 === 0 ? 0.8 : -0.65);
          const dotX = Math.cos(orbitAngle) * radiusX;
          const dotY = Math.sin(orbitAngle) * radiusY;
          context.beginPath();
          context.arc(dotX, dotY, index % 3 === 0 ? 2.4 : 1.5, 0, Math.PI * 2);
          context.fillStyle = `rgba(${color}, 0.72)`;
          context.shadowBlur = 12;
          context.shadowColor = `rgba(${color}, 0.75)`;
          context.fill();
          context.restore();
        }
      });
    };

    const animate = (time: number) => {
      draw(time);
      if (!motionPreference.matches) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const handleMotionChange = () => {
      cancelAnimationFrame(animationFrame);
      if (motionPreference.matches) {
        draw(0);
      } else {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    resize();
    if (motionPreference.matches) {
      draw(0);
    } else {
      animationFrame = requestAnimationFrame(animate);
    }
    window.addEventListener("resize", resize);
    motionPreference.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      motionPreference.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div aria-hidden="true" className="magic-rings">
      <canvas ref={canvasRef} className="magic-rings__canvas" />
    </div>
  );
}
