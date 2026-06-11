'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const explosionCanvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<any[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight * 0.65;

    // Animated background gradient
    const animateBackground = () => {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#1A1A1A');
      gradient.addColorStop(0.5, '#111111');
      gradient.addColorStop(1, '#1A1A1A');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Add animated particles
      for (let i = 0; i < 50; i++) {
        const x = (Math.random() * canvas.width);
        const y = (Math.sin(Date.now() * 0.0001 + i) * 50 + Math.random() * canvas.height);
        const size = Math.random() * 2;
        const opacity = Math.sin(Date.now() * 0.001 + i) * 0.5 + 0.3;

        ctx.fillStyle = `rgba(201, 168, 76, ${opacity})`;
        ctx.fillRect(x, y, size, size);
      }

      requestAnimationFrame(animateBackground);
    };

    animateBackground();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 0.65;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Explosion Effect Animation
  useEffect(() => {
    const explosionCanvas = explosionCanvasRef.current;
    if (!explosionCanvas) return;

    const ctx = explosionCanvas.getContext('2d');
    if (!ctx) return;

    explosionCanvas.width = explosionCanvas.offsetWidth;
    explosionCanvas.height = explosionCanvas.offsetHeight;

    const centerX = explosionCanvas.width / 2;
    const centerY = explosionCanvas.height / 2;

    const createExplosion = () => {
      const particleCount = 30;
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.random() * Math.PI * 2);
        const speed = 3 + Math.random() * 7;
        const size = 2 + Math.random() * 8;
        
        particlesRef.current.push({
          x: centerX,
          y: centerY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: size,
          life: 1,
          maxLife: 1,
          color: ['#C9A84C', '#C0C0C0', '#4CAF50'][Math.floor(Math.random() * 3)]
        });
      }
    };

    const animateExplosion = () => {
      ctx.clearRect(0, 0, explosionCanvas.width, explosionCanvas.height);

      // Update and draw particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const particle = particlesRef.current[i];
        
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= 0.02;
        particle.vy += 0.15; // gravity effect

        if (particle.life <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `${particle.color}${Math.floor(particle.life * 255).toString(16).padStart(2, '0')}`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(animateExplosion);
    };

    // Create explosions continuously
    const explosionInterval = setInterval(createExplosion, 600);
    animateExplosion();

    const handleResize = () => {
      explosionCanvas.width = explosionCanvas.offsetWidth;
      explosionCanvas.height = explosionCanvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearInterval(explosionInterval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative w-full h-screen flex items-center overflow-hidden pt-20">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="z-10">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-[#C9A84C]/20 text-[#C9A84C] rounded-full text-sm font-semibold">
              Premium Care Within Reach
            </span>
          </div>

          <h1 className="brand-display text-5xl md:text-6xl text-white mb-6 leading-tight">
            Sophisticated Detailing,<br />
            <span className="text-[#C9A84C]">Eco-Conscious</span>
          </h1>

          <p className="text-xl text-[#C0C0C0] mb-8 leading-relaxed">
            Premium car detailing delivered to your driveway. Eco-friendly solutions that protect your vehicle and the environment.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/booking"
              className="px-8 py-4 bg-[#C9A84C] hover:bg-[#B8963C] text-[#1A1A1A] font-semibold rounded-lg transition transform hover:scale-105"
            >
              Book Your Detail
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 border-2 border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C]/10 font-semibold rounded-lg transition"
            >
              View Packages
            </Link>
          </div>

          <div className="mt-10 flex items-center space-x-8">
            <div>
              <div className="text-3xl font-bold text-amber-400">500+</div>
              <div className="text-gray-400 text-sm">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400">4.9★</div>
              <div className="text-gray-400 text-sm">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-amber-400">100%</div>
              <div className="text-gray-400 text-sm">Eco-Friendly</div>
            </div>
          </div>
        </div>

        {/* Right Side - Explosion Effect */}
        <div className="hidden md:flex items-center justify-center z-10">
          <div className="w-96 h-96 rounded-2xl border border-[#C9A84C]/30 flex items-center justify-center backdrop-blur-sm overflow-hidden">
            <canvas
              ref={explosionCanvasRef}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
