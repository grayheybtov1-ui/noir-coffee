'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { content } from '@/data/translations';
import { Play, Pause, RotateCcw, ChevronRight, Sparkles } from 'lucide-react';

export default function InteractiveBrewingStory() {
  const { language } = useLanguage();
  const t = content[language].story;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0); // 0 to 1 across active step

  // Step names & tags
  const steps = t.steps;

  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle state for beans, grounds, liquid droplets, ripples
    interface Bean {
      x: number;
      y: number;
      vx: number;
      vy: number;
      angle: number;
      vAngle: number;
      size: number;
    }

    interface GroundParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
    }

    interface SteamParticle {
      x: number;
      y: number;
      vy: number;
      vx: number;
      radius: number;
      alpha: number;
    }

    // Initialize beans
    const beans: Bean[] = Array.from({ length: 18 }, () => ({
      x: 100 + Math.random() * 400,
      y: 80 + Math.random() * 240,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() - 0.5) * 0.02,
      size: 14 + Math.random() * 10,
    }));

    // Initialize grounds
    const grounds: GroundParticle[] = Array.from({ length: 70 }, () => ({
      x: 200 + (Math.random() - 0.5) * 120,
      y: 120 + Math.random() * 200,
      vx: (Math.random() - 0.5) * 1.5,
      vy: 1.2 + Math.random() * 2,
      size: 2 + Math.random() * 3,
      color: Math.random() > 0.5 ? '#33241D' : '#5A4237',
      alpha: 0.8 + Math.random() * 0.2,
    }));

    // Steam particles
    const steams: SteamParticle[] = Array.from({ length: 25 }, () => ({
      x: 300 + (Math.random() - 0.5) * 80,
      y: 280 + Math.random() * 80,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -0.6 - Math.random() * 0.5,
      radius: 6 + Math.random() * 8,
      alpha: 0.1 + Math.random() * 0.2,
    }));

    let ripplePhase = 0;
    let liquidFillLevel = 0.1; // 0 to 1 inside cup

    // Helper: Draw realistic roasted coffee bean with central crease
    const drawCoffeeBean = (x: number, y: number, angle: number, size: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = opacity;

      // Bean body (espresso gradient)
      const grad = ctx.createRadialGradient(-size * 0.2, -size * 0.2, size * 0.1, 0, 0, size);
      grad.addColorStop(0, '#5A4237');
      grad.addColorStop(0.7, '#33241D');
      grad.addColorStop(1, '#241A16');

      ctx.fillStyle = grad;
      ctx.beginPath();
      // Ellipse bean shape
      ctx.ellipse(0, 0, size, size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();

      // Deep golden roast edge highlight
      ctx.strokeStyle = 'rgba(166, 107, 67, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Curved bean center crack/crease
      ctx.beginPath();
      ctx.moveTo(-size * 0.8, 0);
      ctx.bezierCurveTo(-size * 0.2, -size * 0.2, size * 0.2, size * 0.2, size * 0.8, 0);
      ctx.strokeStyle = '#18100E';
      ctx.lineWidth = Math.max(1.5, size * 0.12);
      ctx.stroke();

      // Subtle crema reflection on curve
      ctx.beginPath();
      ctx.moveTo(-size * 0.5, -size * 0.25);
      ctx.bezierCurveTo(-size * 0.1, -size * 0.35, size * 0.2, -size * 0.2, size * 0.4, -size * 0.15);
      ctx.strokeStyle = 'rgba(243, 239, 231, 0.15)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    };

    // Render loop
    const render = (time: number) => {
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      const rect = canvas.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;

      ctx.clearRect(0, 0, W, H);

      // Ambient background texture / grid
      ctx.save();
      ctx.strokeStyle = 'rgba(228, 216, 200, 0.4)';
      ctx.lineWidth = 1;
      // Precision crosshairs for craft aesthetic
      ctx.beginPath();
      ctx.moveTo(30, 30);
      ctx.lineTo(50, 30);
      ctx.moveTo(30, 30);
      ctx.lineTo(30, 50);
      ctx.moveTo(W - 30, 30);
      ctx.lineTo(W - 50, 30);
      ctx.moveTo(W - 30, 30);
      ctx.lineTo(W - 30, 50);
      ctx.moveTo(30, H - 30);
      ctx.lineTo(50, H - 30);
      ctx.moveTo(30, H - 30);
      ctx.lineTo(30, H - 50);
      ctx.moveTo(W - 30, H - 30);
      ctx.lineTo(W - 50, H - 30);
      ctx.moveTo(W - 30, H - 30);
      ctx.lineTo(W - 30, H - 50);
      ctx.stroke();
      ctx.restore();

      const centerX = W / 2;
      const centerY = H / 2;

      // STAGE RENDERING
      if (activeStep === 0) {
        // --- STAGE 1: FLOATING SINGLE ORIGIN BEANS ---
        beans.forEach((b) => {
          b.x += b.vx;
          b.y += b.vy;
          b.angle += b.vAngle;

          // Bounce smoothly within bounds
          if (b.x < 50 || b.x > W - 50) b.vx *= -1;
          if (b.y < 50 || b.y > H - 50) b.vy *= -1;

          drawCoffeeBean(b.x, b.y, b.angle, b.size, 0.95);
        });

        // Stage label in canvas
        ctx.fillStyle = '#8B8178';
        ctx.font = '11px Inter, sans-serif';
        ctx.letterSpacing = '2px';
        ctx.fillText('ETHIOPIA YIRGACHEFFE · 100% ARABICA', centerX - 120, H - 35);
      } 
      else if (activeStep === 1) {
        // --- STAGE 2: GRINDING PROCESS ---
        // Upper grinder burr representation
        const burrWidth = Math.min(220, W * 0.6);
        ctx.fillStyle = '#241A16';
        ctx.fillRect(centerX - burrWidth / 2, 60, burrWidth, 40);

        // Burr steel teeth markers
        ctx.fillStyle = '#A66B43';
        for (let i = 0; i < burrWidth; i += 18) {
          ctx.beginPath();
          ctx.moveTo(centerX - burrWidth / 2 + i, 100);
          ctx.lineTo(centerX - burrWidth / 2 + i + 9, 114);
          ctx.lineTo(centerX - burrWidth / 2 + i + 18, 100);
          ctx.fill();
        }

        // Beans entering grinder
        beans.slice(0, 8).forEach((b, i) => {
          const targetX = centerX + (i - 4) * 22;
          const targetY = 70;
          drawCoffeeBean(targetX, targetY, b.angle + time * 0.002, 11, 0.85);
        });

        // Falling micro-grounds
        grounds.forEach((g) => {
          g.y += g.vy * 2.5;
          g.x += Math.sin(time * 0.005 + g.y * 0.05) * 0.8;
          if (g.y > H - 100) {
            g.y = 115;
            g.x = centerX + (Math.random() - 0.5) * (burrWidth * 0.7);
          }

          ctx.fillStyle = g.color;
          ctx.globalAlpha = g.alpha;
          ctx.fillRect(g.x, g.y, g.size, g.size);
        });

        // Ground mound in portafilter basket
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#33241D';
        ctx.beginPath();
        ctx.moveTo(centerX - 90, H - 90);
        ctx.quadraticCurveTo(centerX, H - 110, centerX + 90, H - 90);
        ctx.lineTo(centerX + 85, H - 70);
        ctx.lineTo(centerX - 85, H - 70);
        ctx.closePath();
        ctx.fill();

        // Technical caliper text
        ctx.fillStyle = '#A66B43';
        ctx.font = '11px Inter, sans-serif';
        ctx.fillText('PARTICLE CALIBRATION: 280-320µm', centerX - 95, H - 35);
      } 
      else if (activeStep === 2) {
        // --- STAGE 3: 9 BAR PORTAFILTER EXTRACTION ---
        // Group head
        ctx.fillStyle = '#241A16';
        ctx.fillRect(centerX - 120, 50, 240, 50);

        // Chrome portafilter handle & body
        ctx.fillStyle = '#33241D';
        ctx.fillRect(centerX - 80, 100, 160, 45);

        // Portafilter handle extending right
        ctx.fillStyle = '#241A16';
        ctx.fillRect(centerX + 80, 110, 100, 24);

        // Pressure Gauge
        const gaugeX = centerX - 60;
        const gaugeY = 75;
        ctx.fillStyle = '#F3EFE7';
        ctx.fillRect(gaugeX - 20, gaugeY - 14, 40, 28);
        ctx.fillStyle = '#241A16';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.fillText('9.2 BAR', gaugeX - 18, gaugeY + 5);

        // Spout dual stream
        const spout1X = centerX - 25;
        const spout2X = centerX + 25;
        const streamYStart = 145;

        // Golden amber espresso droplet trails
        const flowTime = time * 0.008;
        ctx.strokeStyle = '#A66B43';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(spout1X, streamYStart);
        ctx.lineTo(spout1X + Math.sin(flowTime) * 1.5, H - 120);
        ctx.moveTo(spout2X, streamYStart);
        ctx.lineTo(spout2X + Math.cos(flowTime) * 1.5, H - 120);
        ctx.stroke();

        // Golden reflection inside streams
        ctx.strokeStyle = '#D5C4AF';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(spout1X - 1, streamYStart);
        ctx.lineTo(spout1X - 1, H - 120);
        ctx.moveTo(spout2X - 1, streamYStart);
        ctx.lineTo(spout2X - 1, H - 120);
        ctx.stroke();

        // Glass shot server below
        ctx.strokeStyle = '#8B8178';
        ctx.lineWidth = 2;
        ctx.strokeRect(centerX - 45, H - 125, 90, 60);

        // Filling espresso in shot glass
        ctx.fillStyle = '#33241D';
        ctx.fillRect(centerX - 43, H - 100, 86, 33);
        // Golden crema layer on shot
        ctx.fillStyle = '#A66B43';
        ctx.fillRect(centerX - 43, H - 103, 86, 6);

        // Status text
        ctx.fillStyle = '#8B8178';
        ctx.font = '11px Inter, sans-serif';
        ctx.fillText('FLOW RATE: 2.1 ml/s · TEMP: 92.5°C', centerX - 95, H - 35);
      } 
      else if (activeStep === 3) {
        // --- STAGE 4: REALISTIC ESPRESSO STREAM & CUP FILLING WITH RIPPLE PHYSICS ---
        ripplePhase += 0.08;
        if (isPlaying) {
          liquidFillLevel = Math.min(0.85, liquidFillLevel + 0.002);
        }

        // Cup dimensions
        const cupWidth = Math.min(220, W * 0.58);
        const cupHeight = 130;
        const cupX = centerX - cupWidth / 2;
        const cupY = H - cupHeight - 65;

        // 1. Ceramic Cup Body (Square geometry as required)
        ctx.fillStyle = '#241A16';
        ctx.fillRect(cupX, cupY, cupWidth, cupHeight);

        // Cup handle (square)
        ctx.strokeStyle = '#241A16';
        ctx.lineWidth = 10;
        ctx.strokeRect(cupX + cupWidth, cupY + 25, 30, 60);

        // Cup interior wall (cream background)
        const innerMargin = 8;
        ctx.fillStyle = '#E8E0D4';
        ctx.fillRect(cupX + innerMargin, cupY + innerMargin, cupWidth - innerMargin * 2, cupHeight - innerMargin);

        // 2. Liquid filling height
        const maxFillHeight = cupHeight - 20;
        const currentFillHeight = maxFillHeight * liquidFillLevel;
        const liquidTopY = cupY + cupHeight - currentFillHeight;

        // Dark espresso body
        const liquidGrad = ctx.createLinearGradient(0, liquidTopY, 0, cupY + cupHeight);
        liquidGrad.addColorStop(0, '#A66B43'); // top crema
        liquidGrad.addColorStop(0.15, '#443027');
        liquidGrad.addColorStop(1, '#241A16');

        ctx.fillStyle = liquidGrad;
        ctx.fillRect(cupX + innerMargin, liquidTopY, cupWidth - innerMargin * 2, currentFillHeight);

        // 3. Fluid ripple physics on liquid surface
        ctx.save();
        ctx.beginPath();
        const leftX = cupX + innerMargin;
        const rightX = cupX + cupWidth - innerMargin;
        ctx.moveTo(leftX, liquidTopY);

        for (let x = leftX; x <= rightX; x += 4) {
          const distFromStream = Math.abs(x - centerX);
          const rippleAmp = Math.max(0, 3.5 - distFromStream * 0.035);
          const wave = Math.sin(ripplePhase + distFromStream * 0.18) * rippleAmp;
          ctx.lineTo(x, liquidTopY + wave);
        }

        ctx.lineTo(rightX, liquidTopY + 8);
        ctx.lineTo(leftX, liquidTopY + 8);
        ctx.closePath();
        ctx.fillStyle = '#B87A50'; // Golden crema ripple crest
        ctx.fill();
        ctx.restore();

        // 4. Continuous viscous pouring stream from top
        const streamTopY = 40;
        const streamW = 6;
        const streamSway = Math.sin(time * 0.007) * 1.5;

        // Outer dark stream
        ctx.fillStyle = '#443027';
        ctx.fillRect(centerX - streamW / 2 + streamSway, streamTopY, streamW, liquidTopY - streamTopY);

        // Inner glowing golden honey stream
        ctx.fillStyle = '#A66B43';
        ctx.fillRect(centerX - streamW / 4 + streamSway, streamTopY, streamW / 2, liquidTopY - streamTopY);

        // Stream impact splash droplets
        ctx.fillStyle = '#D5C4AF';
        for (let i = 0; i < 4; i++) {
          const splashX = centerX + (Math.sin(time * 0.02 + i) * 16);
          const splashY = liquidTopY - 3 - Math.abs(Math.cos(time * 0.02 + i) * 8);
          ctx.fillRect(splashX, splashY, 2, 2);
        }

        // 5. Rising aroma steam
        steams.forEach((st) => {
          st.y += st.vy;
          st.x += st.vx + Math.sin(time * 0.003 + st.y * 0.05) * 0.4;
          if (st.y < liquidTopY - 140) {
            st.y = liquidTopY - 5;
            st.x = centerX + (Math.random() - 0.5) * 40;
          }

          ctx.fillStyle = `rgba(243, 239, 231, ${st.alpha})`;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.radius, 0, Math.PI * 2);
          ctx.fill();
        });

        // Volume readout
        ctx.fillStyle = '#8B8178';
        ctx.font = '11px Inter, sans-serif';
        const ml = Math.round(liquidFillLevel * 60);
        ctx.fillText(`VOLUME: ${ml} ml · YIELD: 36g · EXTRACTION TIME: 27s`, centerX - 110, H - 25);
      } 
      else if (activeStep === 4) {
        // --- STAGE 5: LATTE ART FORMATION (ROSETTA / HEART IN SILKY CREMA) ---
        const cupWidth = Math.min(240, W * 0.6);
        const cupHeight = 140;
        const cupX = centerX - cupWidth / 2;
        const cupY = H - cupHeight - 60;

        // Cup Body
        ctx.fillStyle = '#241A16';
        ctx.fillRect(cupX, cupY, cupWidth, cupHeight);

        // Handle
        ctx.strokeStyle = '#241A16';
        ctx.lineWidth = 10;
        ctx.strokeRect(cupX + cupWidth, cupY + 30, 30, 60);

        // Cup interior full of espresso crema
        const innerMargin = 8;
        ctx.fillStyle = '#33241D';
        ctx.fillRect(cupX + innerMargin, cupY + innerMargin, cupWidth - innerMargin * 2, cupHeight - innerMargin);

        // Rich golden crema surface
        const surfaceGrad = ctx.createRadialGradient(centerX, centerY + 10, 20, centerX, centerY + 10, cupWidth * 0.45);
        surfaceGrad.addColorStop(0, '#A66B43');
        surfaceGrad.addColorStop(0.7, '#6E452B');
        surfaceGrad.addColorStop(1, '#33241D');
        ctx.fillStyle = surfaceGrad;
        ctx.fillRect(cupX + innerMargin + 4, cupY + innerMargin + 4, cupWidth - innerMargin * 2 - 8, cupHeight - innerMargin - 8);

        // Latte art pattern: Delicate milk microfoam rosette / tulip
        ctx.save();
        ctx.fillStyle = '#FAF8F5';
        ctx.strokeStyle = '#FAF8F5';

        const artCenterY = cupY + cupHeight * 0.52;
        const artScale = 1.0;

        // Petals of the tulip / rosetta
        for (let p = 0; p < 5; p++) {
          const petalY = artCenterY - 35 + p * 16;
          const petalW = (4 - p * 0.5) * 12 * artScale;
          const petalH = 10 * artScale;

          ctx.beginPath();
          ctx.ellipse(centerX, petalY, petalW, petalH, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Stem / cut through center
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(centerX, artCenterY - 45);
        ctx.lineTo(centerX, artCenterY + 45);
        ctx.stroke();

        // Base heart
        ctx.beginPath();
        ctx.arc(centerX - 8, artCenterY + 38, 7, 0, Math.PI * 2);
        ctx.arc(centerX + 8, artCenterY + 38, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(centerX - 15, artCenterY + 40);
        ctx.lineTo(centerX, artCenterY + 54);
        ctx.lineTo(centerX + 15, artCenterY + 40);
        ctx.fill();

        ctx.restore();

        // Steam gently floating off the hot cup
        steams.forEach((st) => {
          st.y += st.vy * 0.8;
          st.x += st.vx + Math.sin(time * 0.003 + st.y * 0.05) * 0.3;
          if (st.y < cupY - 100) {
            st.y = cupY + 10;
            st.x = centerX + (Math.random() - 0.5) * (cupWidth * 0.5);
          }

          ctx.fillStyle = `rgba(243, 239, 231, ${st.alpha * 0.7})`;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.radius, 0, Math.PI * 2);
          ctx.fill();
        });

        // Signature completion stamp
        ctx.fillStyle = '#A66B43';
        ctx.font = '11px Inter, sans-serif';
        ctx.fillText('FINISH: 65°C SILKY MICROFOAM · READY TO SERVE', centerX - 120, H - 25);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [activeStep, isPlaying]);

  // Auto-play timer through stages
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPlaying, steps.length]);

  return (
    <section id="story" className="relative py-24 md:py-32 bg-cream-50 border-b border-beige-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-caramel uppercase mb-3">
              <span className="w-6 h-[1px] bg-caramel"></span>
              {t.kicker}
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-espresso-900 leading-[1.08] font-normal tracking-tight">
              {t.title}
            </h2>
            <p className="mt-4 text-base md:text-lg text-muted-grey font-light leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Interactive Player Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="flex items-center gap-2 px-4 py-2.5 bg-espresso-900 text-cream-100 hover:bg-espresso-800 text-xs tracking-wider uppercase transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>{language === 'az' ? 'Fasilə' : language === 'ru' ? 'Пауза' : 'Pause'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{language === 'az' ? 'Davam et' : language === 'ru' ? 'Продолжить' : 'Play'}</span>
                </>
              )}
            </button>
            <button
              onClick={() => {
                setActiveStep(0);
                setIsPlaying(true);
              }}
              aria-label="Restart story"
              className="p-2.5 border border-espresso-900 text-espresso-900 hover:bg-espresso-900 hover:text-cream-100 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Step Selector Tabs (Zero border radius) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-10">
          {steps.map((st, index) => {
            const isActive = activeStep === index;
            return (
              <button
                key={st.num}
                onClick={() => {
                  setActiveStep(index);
                  setIsPlaying(false);
                }}
                className={`text-left p-4 transition-all duration-300 relative border ${
                  isActive
                    ? 'bg-espresso-900 text-cream-100 border-espresso-900 shadow-sm'
                    : 'bg-white text-espresso-900 border-beige-200 hover:border-caramel hover:bg-cream-100'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-mono font-semibold ${isActive ? 'text-caramel' : 'text-muted-grey'}`}>
                    {st.num}
                  </span>
                  <span className={`text-[10px] tracking-wider uppercase px-1.5 py-0.5 border ${
                    isActive ? 'border-caramel/40 text-cream-200' : 'border-beige-200 text-muted-grey'
                  }`}>
                    {st.badge}
                  </span>
                </div>
                <h4 className="text-sm font-medium leading-snug line-clamp-1 mb-1">
                  {st.title}
                </h4>
                <p className={`text-xs line-clamp-2 ${isActive ? 'text-cream-200/80 font-light' : 'text-muted-grey font-light'}`}>
                  {st.desc}
                </p>

                {/* Progress bar inside active step */}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-caramel animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {/* Main Interactive Stage Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Canvas Box: 60fps Physics & Pouring Simulation */}
          <div className="lg:col-span-8 bg-white border border-beige-200 p-4 md:p-8 relative min-h-[420px] md:min-h-[500px] flex flex-col justify-between overflow-hidden">
            
            {/* Visual Header / Metadata */}
            <div className="flex items-center justify-between text-xs text-muted-grey border-b border-beige-100 pb-3 z-10">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-caramel inline-block animate-ping"></span>
                <span className="font-mono text-espresso-900 font-medium">CANVAS REAL-TIME ENGINE</span>
              </div>
              <div className="font-mono">
                STAGE {activeStep + 1} OF {steps.length}
              </div>
            </div>

            {/* The Live Interactive Canvas */}
            <div className="relative flex-1 w-full my-4 flex items-center justify-center">
              <canvas
                ref={canvasRef}
                className="w-full h-[360px] md:h-[420px] block cursor-pointer"
                onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                title={
                  language === 'az'
                    ? 'Klikləyərək növbəti mərhələyə keçin'
                    : language === 'ru'
                    ? 'Нажмите для перехода к следующему этапу'
                    : 'Click to advance to the next stage'
                }
              />
            </div>

            {/* Stage Footer Banner */}
            <div className="flex items-center justify-between text-xs text-muted-grey border-t border-beige-100 pt-3 z-10">
              <span className="text-[11px] text-espresso-900">
                {language === 'az'
                  ? 'Künclər 90° · Fizika simulyasiyası'
                  : language === 'ru'
                  ? 'Углы 90° · Симуляция физики'
                  : 'Square 90° Geometry · Physics Simulation'}
              </span>
              <span className="text-[11px] text-caramel underline cursor-pointer" onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}>
                {language === 'az'
                  ? 'Növbəti mərhələ →'
                  : language === 'ru'
                  ? 'Следующий этап →'
                  : 'Next stage →'}
              </span>
            </div>
          </div>

          {/* Editorial Step Deep-Dive Card */}
          <div className="lg:col-span-4 bg-espresso-900 text-cream-100 p-8 md:p-10 flex flex-col justify-between border border-espresso-800">
            <div>
              <div className="text-caramel font-mono text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{steps[activeStep].badge}</span>
              </div>
              <span className="font-serif text-6xl text-cream-200/20 block font-light mb-2">
                {steps[activeStep].num}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl text-cream-100 mb-4 leading-tight">
                {steps[activeStep].title}
              </h3>
              <p className="text-sm md:text-base text-cream-200/80 leading-relaxed font-light mb-8">
                {steps[activeStep].desc}
              </p>

              {/* Technical Specialty Notes */}
              <div className="space-y-3 border-t border-espresso-700/60 pt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-grey">
                    {language === 'az'
                      ? 'Optimal Hərarət'
                      : language === 'ru'
                      ? 'Оптимальная температура'
                      : 'Optimal Temperature'}
                  </span>
                  <span className="font-mono text-cream-100">92.5 °C</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-grey">
                    {language === 'az'
                      ? 'Dəqiqlik Nisbəti'
                      : language === 'ru'
                      ? 'Пропорция заваривания'
                      : 'Brew Ratio'}
                  </span>
                  <span className="font-mono text-cream-100">1 : 2.0</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-grey">
                    {language === 'az'
                      ? 'Ekstraksiya Təzyiqi'
                      : language === 'ru'
                      ? 'Давление экстракции'
                      : 'Pump Pressure'}
                  </span>
                  <span className="font-mono text-cream-100">9.0 BAR</span>
                </div>
              </div>
            </div>

            {/* Next Action */}
            <button
              onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
              className="mt-8 w-full py-3.5 bg-caramel hover:bg-caramel-light text-cream-100 text-xs tracking-wider uppercase font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <span>
                {language === 'az'
                  ? 'Növbəti addımı izlə'
                  : language === 'ru'
                  ? 'Следующий этап'
                  : 'Inspect next step'}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
