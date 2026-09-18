"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  alpha: number;
  baseAlpha: number;
  color: string;
  pulseSpeed: number;
  pulsePhase: number;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  baseAlpha: number;
  twinkleSpeed: number;
}

export default function AntigravityCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates with full viewport tracking
    const mouse = {
      x: width * 0.5,
      y: height * 0.5,
      targetX: width * 0.5,
      targetY: height * 0.5,
      radius: 220,
      isHovering: false,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.isHovering = true;
    };

    const handleMouseLeave = () => {
      mouse.targetX = width * 0.5;
      mouse.targetY = height * 0.5;
      mouse.isHovering = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const colors = [
      "rgba(0, 242, 254, ",   // Neon cyan
      "rgba(56, 189, 248, ",  // Sky blue
      "rgba(99, 102, 241, ",  // Indigo / soft violet
      "rgba(147, 197, 253, ", // Soft blue
      "rgba(255, 255, 255, ", // Stellar white
    ];

    let particles: Particle[] = [];
    let stars: Star[] = [];

    const initCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      // Higher count to eliminate blank space across widescreen and mobile
      const particleCount = width < 768 ? 85 : 180;
      const starCount = width < 768 ? 60 : 130;

      // Initialize background stars
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.5 + Math.random() * 1.2,
          alpha: 0.1 + Math.random() * 0.5,
          baseAlpha: 0.1 + Math.random() * 0.5,
          twinkleSpeed: 0.01 + Math.random() * 0.03,
        });
      }

      // Initialize full-screen interactive constellation particles
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        const baseRadius = 1 + Math.random() * 2;
        const baseAlpha = 0.25 + Math.random() * 0.55;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.65,
          vy: (Math.random() - 0.5) * 0.65,
          radius: baseRadius,
          baseRadius,
          alpha: baseAlpha,
          baseAlpha,
          color: colors[Math.floor(Math.random() * colors.length)],
          pulseSpeed: 0.02 + Math.random() * 0.03,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    initCanvas();
    window.addEventListener("resize", initCanvas);

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse center interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Dynamic ambient cosmic nebula glow behind particles
      const bgGlow = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        10,
        mouse.x,
        mouse.y,
        Math.max(width, height) * 0.45
      );
      bgGlow.addColorStop(0, "rgba(0, 242, 254, 0.04)");
      bgGlow.addColorStop(0.3, "rgba(79, 70, 229, 0.025)");
      bgGlow.addColorStop(0.7, "rgba(15, 23, 42, 0.01)");
      bgGlow.addColorStop(1, "rgba(3, 3, 5, 0)");
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);

      // Draw background twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.alpha = star.baseAlpha + Math.sin(time * star.twinkleSpeed * 50) * 0.2;
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.05, Math.min(1, star.alpha))})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      const connectionDistance = width < 768 ? 85 : 120;

      // Update and draw constellation particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          // Screen edge bounce with soft wrap
          if (p.x < 0) {
            p.x = 0;
            p.vx *= -1;
          } else if (p.x > width) {
            p.x = width;
            p.vx *= -1;
          }
          if (p.y < 0) {
            p.y = 0;
            p.vy *= -1;
          } else if (p.y > height) {
            p.y = height;
            p.vy *= -1;
          }

          // Interactive gravitational pull from mouse
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distToMouse = Math.hypot(dx, dy);

          if (distToMouse < mouse.radius && mouse.isHovering) {
            const pullForce = (1 - distToMouse / mouse.radius) * 0.9;
            p.x += (dx / distToMouse) * pullForce * 1.8;
            p.y += (dy / distToMouse) * pullForce * 1.8;
            p.alpha = Math.min(1, p.baseAlpha + pullForce * 0.5);
            p.radius = p.baseRadius * (1 + pullForce * 0.8);
          } else {
            p.alpha += (p.baseAlpha - p.alpha) * 0.05;
            p.radius += (p.baseRadius - p.radius) * 0.05;
          }
        }

        // Draw glowing particle
        const pulsingAlpha = p.alpha + Math.sin(time + p.pulsePhase) * 0.15;
        ctx.fillStyle = `${p.color}${Math.max(0.1, Math.min(1, pulsingAlpha))})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles with subtle glowing filaments
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);

          if (dist < connectionDistance) {
            const filamentAlpha = (1 - dist / connectionDistance) * 0.18;
            ctx.strokeStyle = `rgba(0, 242, 254, ${filamentAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", initCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 opacity-90 w-full h-full"
    />
  );
}
