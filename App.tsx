
import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { GOOGLE_FONTS, USER_FONTS_FILENAMES, getCustomFonts, FontStyle } from './constants';

const App: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const [fontIndex, setFontIndex] = useState(0);
  const [showControls, setShowControls] = useState(true);
  
  // Combine all font sources
  const allFonts = useMemo(() => {
    const custom = getCustomFonts();
    return [...GOOGLE_FONTS, ...custom];
  }, []);

  // Inject @font-face rules for local TTF files
  useEffect(() => {
    const customFonts = getCustomFonts() as (FontStyle & { url: string })[];
    if (customFonts.length === 0) return;

    const styleId = 'custom-fonts-styles';
    let styleElement = document.getElementById(styleId) as HTMLStyleElement;
    
    if (!styleElement) {
      styleElement = document.createElement('style');
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }

    const rules = customFonts.map(font => `
      @font-face {
        font-family: '${font.fontFamily}';
        src: url('${font.url}') format('truetype');
        font-weight: normal;
        font-style: normal;
      }
    `).join('\n');

    styleElement.textContent = rules;
  }, []);

  // Touch Handling State
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const minSwipeDistance = 50;

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Persist font choice
  useEffect(() => {
    const saved = localStorage.getItem('zenclock_font_index');
    if (saved !== null) {
      const idx = parseInt(saved, 10);
      if (idx < allFonts.length) {
        setFontIndex(idx);
      }
    }
  }, [allFonts.length]);

  const changeFont = useCallback((direction: 'next' | 'prev') => {
    setFontIndex((prev) => {
      let next;
      if (direction === 'next') {
        next = (prev + 1) % allFonts.length;
      } else {
        next = (prev - 1 + allFonts.length) % allFonts.length;
      }
      localStorage.setItem('zenclock_font_index', next.toString());
      return next;
    });
  }, [allFonts.length]);

  // Gesture handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      changeFont('next');
    } else if (isRightSwipe) {
      changeFont('prev');
    }
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') changeFont('next');
      if (e.key === 'ArrowLeft') changeFont('prev');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [changeFont]);

  // UI Visibility Timeout
  useEffect(() => {
    const timeout = setTimeout(() => setShowControls(false), 3000);
    const handleActivity = () => {
      setShowControls(true);
      clearTimeout(timeout);
      setTimeout(() => setShowControls(false), 3000);
    };
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('touchstart', handleActivity);
    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
      clearTimeout(timeout);
    };
  }, []);

  const currentFont = allFonts[fontIndex];

  return (
    <div 
      className="fixed inset-0 bg-black flex flex-col items-center justify-center overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background for AMOLED depth */}
      <div className="absolute inset-0 bg-black pointer-events-none" />

      {/* Clock Display */}
      <div className="relative z-10 text-center px-4 w-full flex flex-col items-center justify-center">
        <div 
          style={{ fontFamily: currentFont.fontFamily }}
          className="text-white text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] xl:text-[15rem] font-bold tracking-tight transition-all duration-300 select-none cursor-default"
        >
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
          <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl align-middle ml-2 opacity-80">
            {time.toLocaleTimeString([], { second: '2-digit' })}
          </span>
        </div>
        
        <div 
          style={{ fontFamily: currentFont.fontFamily }}
          className="text-white/60 text-lg sm:text-xl md:text-2xl mt-4 uppercase tracking-[0.2em] select-none"
        >
          {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Controls Overlay */}
      <div 
        className={`absolute bottom-12 left-0 right-0 z-20 flex flex-col items-center gap-4 transition-opacity duration-700 pointer-events-none ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex items-center gap-6 px-6 py-2 bg-white/5 rounded-full backdrop-blur-sm border border-white/10">
          <button 
            onClick={() => changeFont('prev')}
            className="text-white/40 hover:text-white transition-colors p-2 pointer-events-auto"
            aria-label="Previous Font"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <div className="flex flex-col items-center min-w-[140px]">
            <span className="text-white/80 text-sm font-medium uppercase tracking-widest text-center">
              {currentFont.name}
            </span>
            {currentFont.isCustom && (
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-tighter">Local Font</span>
            )}
          </div>

          <button 
            onClick={() => changeFont('next')}
            className="text-white/40 hover:text-white transition-colors p-2 pointer-events-auto"
            aria-label="Next Font"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        
        <p className="text-white/30 text-[10px] uppercase tracking-[0.3em] animate-pulse">
          Swipe to switch fonts
        </p>
      </div>

      {/* Fullscreen Toggle */}
      <button 
        onClick={() => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen();
            } else if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }}
        className={`absolute top-6 right-6 text-white/20 hover:text-white/60 transition-opacity duration-700 pointer-events-auto ${
            showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
        </svg>
      </button>
    </div>
  );
};

export default App;
