import React, { useRef, useEffect, useState } from 'react';
import { ArrowRight, Layers, ShieldCheck, Sparkles, CheckCircle2, ChevronDown, Compass, MapPin } from 'lucide-react';

const TOTAL_FRAMES = 120;

export default function ScrollytellingHero({ onOpenQuoteModal }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [activeStage, setActiveStage] = useState('plot');
  const animationFrameId = useRef(null);
  const targetFrameRef = useRef(1);
  const renderedFrameRef = useRef(1);

  // Handle scroll and calculate exact frame & stage
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height - windowHeight;
      const scrolled = -rect.top;

      let progress = scrolled / totalScrollable;
      progress = Math.max(0, Math.min(1, progress));

      setScrollProgress(progress);

      const targetFrame = Math.min(
        TOTAL_FRAMES,
        Math.max(1, Math.floor(progress * (TOTAL_FRAMES - 1)) + 1)
      );
      targetFrameRef.current = targetFrame;

      // Determine active narrative stage
      if (progress < 0.15) {
        setActiveStage('hero');
      } else if (progress < 0.40) {
        setActiveStage('silver');
      } else if (progress < 0.65) {
        setActiveStage('gold');
      } else if (progress < 0.85) {
        setActiveStage('diamond');
      } else {
        setActiveStage('complete');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth canvas rendering loop with high-DPI rendering & procedural architectural vector sequence
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const render = () => {
      // Smooth frame interpolation
      const diff = targetFrameRef.current - renderedFrameRef.current;
      if (Math.abs(diff) > 0.05) {
        renderedFrameRef.current += diff * 0.2;
      } else {
        renderedFrameRef.current = targetFrameRef.current;
      }

      const frame = Math.round(renderedFrameRef.current);
      setCurrentFrame(frame);

      // Handle Retina resolution
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Clear with exact dark navy background (#0A1420)
      ctx.fillStyle = '#0A1420';
      ctx.fillRect(0, 0, width, height);

      // 1. Subtle Dusk Atmospheric Radial Glow
      const glowGradient = ctx.createRadialGradient(
        width / 2,
        height * 0.52,
        20,
        width / 2,
        height * 0.52,
        Math.max(width, height) * 0.65
      );
      glowGradient.addColorStop(0, 'rgba(16, 37, 64, 0.7)');
      glowGradient.addColorStop(0.5, 'rgba(15, 29, 46, 0.4)');
      glowGradient.addColorStop(1, 'rgba(10, 20, 32, 1)');
      ctx.fillStyle = glowGradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Architectural Blueprint Grid & Horizon
      const horizonY = height * 0.68;
      const centerX = width / 2;

      ctx.lineWidth = 1;

      // Draw subtle perspective ground plane
      ctx.strokeStyle = 'rgba(200, 155, 60, 0.08)';
      for (let i = -10; i <= 10; i++) {
        ctx.beginPath();
        ctx.moveTo(centerX + i * (width * 0.04), horizonY);
        ctx.lineTo(centerX + i * (width * 0.12), height);
        ctx.stroke();
      }

      for (let y = horizonY; y < height; y += (height - horizonY) / 7) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 3. Render Home Construction Visuals Based on Frame (1 to 120)
      const progress = (frame - 1) / (TOTAL_FRAMES - 1);
      drawArchitecturalSequence(ctx, width, height, centerX, horizonY, progress, frame);

      // 4. Subtle Dusk Vignette Edges (100% invisible edge blend into #0A1420)
      const vignette = ctx.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.4,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.75
      );
      vignette.addColorStop(0, 'rgba(10, 20, 32, 0)');
      vignette.addColorStop(0.8, 'rgba(10, 20, 32, 0.4)');
      vignette.addColorStop(1, 'rgba(10, 20, 32, 0.95)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      // 5. Minimal Engineering Frame Stamp HUD
      ctx.fillStyle = 'rgba(200, 155, 60, 0.6)';
      ctx.font = '10px "Plus Jakarta Sans", monospace';
      ctx.fillText(
        `AVB-RENDER // SEQUENCE FRAME: ${String(frame).padStart(3, '0')}/${TOTAL_FRAMES} [8K DUSK MODEL]`,
        32,
        height - 24
      );

      ctx.restore();

      animationFrameId.current = requestAnimationFrame(render);
    };

    animationFrameId.current = requestAnimationFrame(render);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  // Architectural visual sequence generator (Blueprint -> Foundation -> Shell -> Finishing -> Villa Hero)
  const drawArchitecturalSequence = (ctx, width, height, cx, groundY, p, frame) => {
    const scale = Math.min(width / 1100, height / 800, 1.2);
    const villaW = 540 * scale;
    const villaH = 340 * scale;
    const left = cx - villaW / 2;
    const top = groundY - villaH;

    // Stage 1: Holographic Blueprint Plot (0% - 15% / Frame 1-18)
    if (p <= 0.20) {
      const blueprintAlpha = Math.max(0.2, 1 - (p - 0.05) * 4);
      ctx.strokeStyle = `rgba(200, 155, 60, ${blueprintAlpha * 0.7})`;
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 1.5;

      // Plot perimeter
      ctx.strokeRect(left - 40 * scale, groundY - 20 * scale, villaW + 80 * scale, 60 * scale);

      // Faint glowing laser blueprint wireframe of the upcoming villa
      ctx.strokeStyle = `rgba(160, 220, 255, ${blueprintAlpha * 0.5})`;
      ctx.strokeRect(left, top, villaW, villaH);
      ctx.strokeRect(left + 20 * scale, top + 30 * scale, villaW * 0.45, villaH * 0.4);
      ctx.strokeRect(left + villaW * 0.55, top + 30 * scale, villaW * 0.4, villaH * 0.4);

      // Pulsing center beacon
      ctx.setLineDash([]);
      ctx.fillStyle = `rgba(200, 155, 60, ${0.4 + Math.sin(frame * 0.1) * 0.3})`;
      ctx.beginPath();
      ctx.arc(cx, groundY, 4, 0, Math.PI * 2);
      ctx.fill();

      // Coordinates
      ctx.fillStyle = `rgba(255, 255, 255, ${blueprintAlpha * 0.6})`;
      ctx.font = '11px "Plus Jakarta Sans", monospace';
      ctx.fillText(`SITE SURVEY: 26.9124° N, 80.9462° E [LUCKNOW]`, left - 30 * scale, groundY + 25 * scale);
    }

    // Stage 2: Foundation & Structure — Silver (15% - 40% / Frame 19-48)
    if (p >= 0.10) {
      const fProg = Math.min(1, Math.max(0, (p - 0.10) / 0.25));

      // Excavation & Concrete Foundation Footing
      ctx.fillStyle = '#142334';
      ctx.fillRect(left - 10 * scale, groundY - 15 * scale * fProg, villaW + 20 * scale, 25 * scale * fProg);

      // Structural RCC Columns & Brickwork Rising
      const colW = 20 * scale;
      const colHeight = villaH * fProg;

      // Columns (Concrete & Steel rebar)
      ctx.fillStyle = '#1D3550';
      ctx.strokeStyle = '#C89B3C';
      ctx.lineWidth = 1;

      for (let i = 0; i <= 4; i++) {
        const colX = left + i * ((villaW - colW) / 4);
        ctx.fillRect(colX, groundY - colHeight, colW, colHeight);
        ctx.strokeRect(colX, groundY - colHeight, colW, colHeight);
      }

      // First-Class Red/Dark Brickwork
      if (fProg > 0.4) {
        const brickProg = (fProg - 0.4) / 0.6;
        const brickH = (villaH * 0.5) * brickProg;
        ctx.fillStyle = '#8B3E2F';
        ctx.fillRect(left + 24 * scale, groundY - brickH, villaW * 0.4, brickH);
        ctx.fillRect(left + villaW * 0.55, groundY - brickH, villaW * 0.4, brickH);

        // Chaukhat door frame
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 2;
        ctx.strokeRect(left + villaW * 0.44, groundY - 80 * scale * brickProg, 45 * scale, 80 * scale * brickProg);
      }
    }

    // Stage 3: Structure to Shell — Gold (40% - 65% / Frame 49-78)
    if (p >= 0.35) {
      const sProg = Math.min(1, Math.max(0, (p - 0.35) / 0.28));

      // Modern Exterior Plaster & Slate Panels
      ctx.fillStyle = '#0F1D2E';
      ctx.fillRect(left, top + (villaH * (1 - sProg)), villaW, villaH * sProg);

      // Geometric Facade Accents & Charcoal Cladding
      ctx.fillStyle = '#15283D';
      ctx.fillRect(left + villaW * 0.5, top + 20 * scale, villaW * 0.46 * sProg, villaH * 0.55);

      // Modern Architectural Glass Windows & Black Aluminium Mullions
      ctx.fillStyle = 'rgba(100, 180, 240, 0.25)';
      ctx.fillRect(left + 30 * scale, top + 40 * scale, villaW * 0.4 * sProg, 90 * scale);
      ctx.fillRect(left + villaW * 0.56, top + 40 * scale, villaW * 0.38 * sProg, 90 * scale);

      // Window Frame Lines
      ctx.strokeStyle = '#2A4365';
      ctx.lineWidth = 2;
      ctx.strokeRect(left + 30 * scale, top + 40 * scale, villaW * 0.4 * sProg, 90 * scale);
      ctx.strokeRect(left + villaW * 0.56, top + 40 * scale, villaW * 0.38 * sProg, 90 * scale);

      // Modern Steel Railing & Main Designer Gate
      if (sProg > 0.6) {
        const gateProg = (sProg - 0.6) / 0.4;
        ctx.strokeStyle = '#C89B3C';
        ctx.lineWidth = 2;
        // Balcony Railing
        ctx.strokeRect(left + 25 * scale, top + 150 * scale, villaW * 0.45, 30 * scale * gateProg);
        // Main Architectural Gate
        ctx.fillStyle = '#102540';
        ctx.fillRect(left - 30 * scale, groundY - 65 * scale * gateProg, 110 * scale, 65 * scale * gateProg);
        ctx.strokeRect(left - 30 * scale, groundY - 65 * scale * gateProg, 110 * scale, 65 * scale * gateProg);
      }
    }

    // Stage 4: Interiors & Finishing — Diamond (65% - 85% / Frame 79-102)
    if (p >= 0.60) {
      const iProg = Math.min(1, Math.max(0, (p - 0.60) / 0.25));

      // Cutaway Glass Effect with Warm Interior Golden Glow
      const interiorGlow = ctx.createRadialGradient(
        left + villaW * 0.3,
        top + 90 * scale,
        10,
        left + villaW * 0.3,
        top + 90 * scale,
        140 * scale
      );
      interiorGlow.addColorStop(0, `rgba(255, 214, 120, ${0.85 * iProg})`);
      interiorGlow.addColorStop(0.5, `rgba(200, 155, 60, ${0.45 * iProg})`);
      interiorGlow.addColorStop(1, 'rgba(15, 29, 46, 0)');
      ctx.fillStyle = interiorGlow;
      ctx.fillRect(left + 20 * scale, top + 35 * scale, villaW * 0.45, 120 * scale);

      // Modular Kitchen Island & Luxury Cabinetry Silhouette
      ctx.fillStyle = `rgba(30, 45, 65, ${iProg})`;
      ctx.fillRect(left + 45 * scale, top + 100 * scale, 95 * scale * iProg, 35 * scale);

      // Quartz countertop gold highlight
      ctx.strokeStyle = `rgba(232, 193, 112, ${iProg})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(left + 45 * scale, top + 100 * scale);
      ctx.lineTo(left + (45 + 95 * iProg) * scale, top + 100 * scale);
      ctx.stroke();

      // False Ceiling Cove LED Strip
      ctx.strokeStyle = `rgba(255, 230, 160, ${0.9 * iProg})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(left + 35 * scale, top + 42 * scale);
      ctx.lineTo(left + (35 + 160 * iProg) * scale, top + 42 * scale);
      ctx.stroke();

      // Glass Balcony Railing with Cyan Reflection
      ctx.fillStyle = `rgba(165, 228, 248, ${0.35 * iProg})`;
      ctx.fillRect(left + 25 * scale, top + 145 * scale, villaW * 0.45 * iProg, 32 * scale);
      ctx.strokeStyle = `rgba(165, 228, 248, ${0.8 * iProg})`;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(left + 25 * scale, top + 145 * scale, villaW * 0.45 * iProg, 32 * scale);
    }

    // Stage 5: Grand Completed Dusk Villa Hero (85% - 100% / Frame 103-120)
    if (p >= 0.80) {
      const heroProg = Math.min(1, Math.max(0, (p - 0.80) / 0.20));

      // Exterior Architectural Facade Spotlights & Warm Dusk Rim Lighting
      ctx.strokeStyle = `rgba(200, 155, 60, ${0.9 * heroProg})`;
      ctx.lineWidth = 3;

      // Villa Perimeter Roofline Gold Trim
      ctx.beginPath();
      ctx.moveTo(left - 10 * scale, top);
      ctx.lineTo(left + villaW + 10 * scale, top);
      ctx.stroke();

      // Dramatic Up-facing Spotlights from Ground
      const spotLeft = ctx.createLinearGradient(left + 40 * scale, groundY, left + 40 * scale, top);
      spotLeft.addColorStop(0, `rgba(255, 220, 130, ${0.45 * heroProg})`);
      spotLeft.addColorStop(1, 'rgba(255, 220, 130, 0)');
      ctx.fillStyle = spotLeft;
      ctx.beginPath();
      ctx.moveTo(left + 30 * scale, groundY);
      ctx.lineTo(left + 15 * scale, top + 30 * scale);
      ctx.lineTo(left + 65 * scale, top + 30 * scale);
      ctx.lineTo(left + 50 * scale, groundY);
      ctx.closePath();
      ctx.fill();

      // Right facade spotlight
      const spotRight = ctx.createLinearGradient(left + villaW - 40 * scale, groundY, left + villaW - 40 * scale, top);
      spotRight.addColorStop(0, `rgba(255, 220, 130, ${0.45 * heroProg})`);
      spotRight.addColorStop(1, 'rgba(255, 220, 130, 0)');
      ctx.fillStyle = spotRight;
      ctx.beginPath();
      ctx.moveTo(left + villaW - 50 * scale, groundY);
      ctx.lineTo(left + villaW - 65 * scale, top + 30 * scale);
      ctx.lineTo(left + villaW - 15 * scale, top + 30 * scale);
      ctx.lineTo(left + villaW - 30 * scale, groundY);
      ctx.closePath();
      ctx.fill();

      // Landscaping pathway lighting
      ctx.fillStyle = `rgba(200, 155, 60, ${0.8 * heroProg})`;
      for (let j = 0; j < 5; j++) {
        ctx.beginPath();
        ctx.arc(left + 80 * scale + j * 70 * scale, groundY + 18 * scale, 3 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  return (
    <section
      ref={containerRef}
      id="hero-scrolly"
      className="relative w-full bg-[#0A1420]"
      style={{ height: '420vh' }}
    >
      {/* Sticky Fullscreen Canvas Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Canvas Layer */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />

        {/* Blueprint HUD Top Right Indicators */}
        <div className="absolute top-24 right-6 md:right-10 z-20 pointer-events-none hidden sm:flex flex-col items-end gap-2">
          <div className="glass-card px-3.5 py-1.5 rounded-full flex items-center gap-2 text-xs text-white/80 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#C89B3C] animate-ping" />
            <span className="font-mono text-[11px] text-[#C89B3C] font-semibold">
              SCROLL DRIVEN 3D RENDER
            </span>
          </div>
          <div className="text-[10px] font-mono text-white/40 tracking-wider">
            FRAME {String(currentFrame).padStart(3, '0')} / {TOTAL_FRAMES} ({(scrollProgress * 100).toFixed(0)}%)
          </div>
        </div>

        {/* =========================================================================
            SYNCHRONIZED STORYTELLING NARRATIVE OVERLAYS (0% to 100% Scroll)
           ========================================================================= */}

        {/* BEAT 1: HERO / INTRO (0% - 15% Scroll) */}
        <div
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 transition-all duration-700 pointer-events-none ${scrollProgress < 0.15
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 -translate-y-8 scale-95'
            }`}
        >
          <div className="max-w-4xl flex flex-col items-center">
            {/* Top architectural pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#102540]/80 border border-[#C89B3C]/30 text-[#C89B3C] text-xs font-semibold uppercase tracking-widest mb-6 animate-pulse-glow">
              <Compass className="w-3.5 h-3.5" />
              <span>Architectural Turnkey Showcase</span>
            </div>

            {/* Giant Title */}
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight mb-4">
              <span className="text-gradient-gold">AVBUILDTECH</span>
            </h1>

            {/* Subtitle */}
            <p className="font-display font-medium text-xl sm:text-2xl md:text-3xl text-white/90 mb-4 tracking-tight">
              Building Spaces. Creating Legacies.
            </p>

            {/* Micro-line */}
            <p className="text-sm sm:text-base text-white/60 max-w-xl mb-8 leading-relaxed">
              Turnkey construction, re-engineered for families who don’t compromise.
            </p>

            {/* Scroll indicator */}
            <div className="flex flex-col items-center gap-2 text-white/40 text-xs tracking-widest uppercase animate-bounce pt-4">
              <span>Scroll to build</span>
              <ChevronDown className="w-4 h-4 text-[#C89B3C]" />
            </div>
          </div>
        </div>

        {/* BEAT 2: FOUNDATION & STRUCTURE — SILVER (15% - 40% Scroll) */}
        <div
          className={`absolute inset-0 z-20 flex items-center px-6 md:px-16 lg:px-24 pointer-events-none transition-all duration-700 ${scrollProgress >= 0.15 && scrollProgress < 0.40
              ? 'opacity-100 translate-x-0'
              : scrollProgress < 0.15
                ? 'opacity-0 -translate-x-12'
                : 'opacity-0 -translate-y-8'
            }`}
        >
          <div className="max-w-xl glass-card p-6 md:p-8 rounded-2xl border-l-4 border-l-[#C89B3C] pointer-events-auto">
            <div className="flex items-center gap-2 mb-3">
              <span className="hud-tag">Stage 01 • Silver</span>
              <span className="text-xs font-mono text-[#C89B3C] font-semibold">₹1,199 / sqft</span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white/95 mb-4 leading-tight">
              Engineered from the <span className="text-gradient-silver">ground up.</span>
            </h2>

            <p className="text-sm sm:text-base text-white/70 mb-3 leading-relaxed">
              Every home starts with a precise foundation, first-class bricks, and structural integrity you can’t see — but will always feel.
            </p>

            <p className="text-xs sm:text-sm text-white/60 leading-relaxed pb-2 border-t border-white/10 pt-3">
              Electrical and plumbing piping laid right the first time, so nothing needs undoing later.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-mono text-[#C89B3C]">
              <ShieldCheck className="w-4 h-4" />
              <span>1st-Class Red Bricks • Earthquake Resistant RCC Frame</span>
            </div>
          </div>
        </div>

        {/* BEAT 3: STRUCTURE TO SHELL — GOLD (40% - 65% Scroll) */}
        <div
          className={`absolute inset-0 z-20 flex items-center justify-end px-6 md:px-16 lg:px-24 pointer-events-none transition-all duration-700 ${scrollProgress >= 0.40 && scrollProgress < 0.65
              ? 'opacity-100 translate-x-0'
              : scrollProgress < 0.40
                ? 'opacity-0 translate-x-12'
                : 'opacity-0 -translate-y-8'
            }`}
        >
          <div className="max-w-xl glass-card p-6 md:p-8 rounded-2xl border-r-4 border-r-[#C89B3C] text-right pointer-events-auto">
            <div className="flex items-center justify-end gap-2 mb-3">
              <span className="text-xs font-mono text-[#C89B3C] font-semibold">₹1,799 / sqft</span>
              <span className="hud-tag">Stage 02 • Gold</span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white/95 mb-4 leading-tight">
              Finished like it’s the <span className="text-gradient-gold">only home</span> we’re building.
            </h2>

            <div className="space-y-2.5 text-xs sm:text-sm text-white/70 mb-4">
              <p className="flex items-center justify-end gap-2">
                <span>Fabrication and railing work finished to the millimetre.</span>
                <CheckCircle2 className="w-4 h-4 text-[#C89B3C] shrink-0" />
              </p>
              <p className="flex items-center justify-end gap-2">
                <span>Electrical and plumbing fittings that just work, from day one.</span>
                <CheckCircle2 className="w-4 h-4 text-[#C89B3C] shrink-0" />
              </p>
              <p className="flex items-center justify-end gap-2">
                <span>A main gate that makes the whole street notice.</span>
                <CheckCircle2 className="w-4 h-4 text-[#C89B3C] shrink-0" />
              </p>
            </div>

            <div className="pt-2 border-t border-white/10 text-xs font-mono text-white/50">
              Complete Shell • Plaster & Putty • Precision Metal Fabrication
            </div>
          </div>
        </div>

        {/* BEAT 4: INTERIORS & FINISHING — DIAMOND (65% - 85% Scroll) */}
        <div
          className={`absolute inset-0 z-20 flex items-center px-6 md:px-16 lg:px-24 pointer-events-none transition-all duration-700 ${scrollProgress >= 0.65 && scrollProgress < 0.85
              ? 'opacity-100 translate-y-0'
              : scrollProgress < 0.65
                ? 'opacity-0 translate-y-12'
                : 'opacity-0 -translate-y-8'
            }`}
        >
          <div className="max-w-xl glass-card p-6 md:p-8 rounded-2xl border-l-4 border-l-[#A5E4F8] pointer-events-auto">
            <div className="flex items-center gap-2 mb-3">
              <span className="hud-tag" style={{ color: '#70C5E8', borderColor: 'rgba(112, 197, 232, 0.4)', background: 'rgba(112, 197, 232, 0.1)' }}>
                Stage 03 • Diamond
              </span>
              <span className="text-xs font-mono text-[#A5E4F8] font-semibold">₹1,999 / sqft</span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white/95 mb-4 leading-tight">
              A home that’s <span className="text-gradient-diamond">ready to live in</span>, not just move into.
            </h2>

            <p className="text-sm sm:text-base text-white/70 mb-3 leading-relaxed">
              One modular kitchen, one wardrobe, false ceiling in the rooms that matter most.
            </p>

            <p className="text-xs sm:text-sm text-white/60 leading-relaxed pb-2 border-t border-white/10 pt-3">
              Glass railings and POP work that turn a house into somewhere you’re proud to invite people.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-mono text-[#A5E4F8]">
              <Sparkles className="w-4 h-4" />
              <span>Turnkey Living • LED False Ceilings • Modular Kitchen & Wardrobe</span>
            </div>
          </div>
        </div>

        {/* BEAT 5: COMPLETE & HERO CTA (85% - 100% Scroll) */}
        <div
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 transition-all duration-700 pointer-events-none ${scrollProgress >= 0.85
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-12 scale-95'
            }`}
        >
          <div className="max-w-3xl glass-card p-8 md:p-10 rounded-3xl border border-[#C89B3C]/40 shadow-2xl pointer-events-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#102540] border border-[#C89B3C]/40 text-[#C89B3C] text-xs font-semibold uppercase tracking-widest mb-4">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Turnkey Handover Complete</span>
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-3 tracking-tight">
              Your home. <span className="text-gradient-gold">Built without surprises.</span>
            </h2>

            <p className="font-display text-base sm:text-lg text-white/80 max-w-xl mx-auto mb-6 leading-relaxed">
              AVBUILDTECH. Transparent pricing, honest construction, from foundation to finish.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <button
                onClick={onOpenQuoteModal}
                className="btn-gold-primary text-sm sm:text-base py-3 px-8 w-full sm:w-auto"
                id="hero-cta-quote-btn"
              >
                <span>Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#packages-section"
                className="btn-secondary-ghost text-sm sm:text-base py-3 px-6 w-full sm:w-auto"
              >
                View Rate Chart & Packages
              </a>
            </div>

            {/* Service regions */}
            <div className="flex items-center justify-center gap-2 text-xs text-white/50 border-t border-white/10 pt-4">
              <MapPin className="w-3.5 h-3.5 text-[#C89B3C]" />
              <span>Serving Lucknow, Barabanki, Sitapur & Hardoi</span>
            </div>
          </div>
        </div>

        {/* BOTTOM HUD TIMELINE CONTROLLER */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-11/12 max-w-2xl pointer-events-none">
          <div className="glass-card px-4 py-2.5 rounded-full flex items-center justify-between gap-4 border border-white/10">
            {/* Progress track */}
            <div className="flex-1 flex flex-col gap-1">
              <div className="flex justify-between text-[10px] uppercase font-mono tracking-widest text-white/50">
                <span className={activeStage === 'hero' ? 'text-[#C89B3C] font-bold' : ''}>01 Plot</span>
                <span className={activeStage === 'silver' ? 'text-[#C89B3C] font-bold' : ''}>02 Silver</span>
                <span className={activeStage === 'gold' ? 'text-[#C89B3C] font-bold' : ''}>03 Gold</span>
                <span className={activeStage === 'diamond' ? 'text-[#A5E4F8] font-bold' : ''}>04 Diamond</span>
                <span className={activeStage === 'complete' ? 'text-[#C89B3C] font-bold' : ''}>05 Handover</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#102540] via-[#C89B3C] to-[#E8C170] transition-all duration-75"
                  style={{ width: `${scrollProgress * 100}%` }}
                />
              </div>
            </div>

            <div className="text-xs font-mono text-[#C89B3C] font-semibold shrink-0">
              {(scrollProgress * 100).toFixed(0)}%
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
