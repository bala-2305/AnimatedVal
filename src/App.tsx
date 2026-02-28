/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Heart, Sparkles, Send, RefreshCw, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FloatingHeartProps {
  key?: React.Key;
  delay?: number;
  size?: number;
  left?: string;
  duration?: number;
  parallaxFactor?: number;
}

const FloatingHeart = ({ delay = 0, size = 24, left = '50%', duration = 4, parallaxFactor = 1 }: FloatingHeartProps) => {
  const { scrollY } = useScroll();
  const yOffset = useTransform(scrollY, [0, 1000], [0, -200 * parallaxFactor]);

  return (
    <motion.div
      initial={{ y: '100vh', opacity: 0, scale: 0.5 }}
      animate={{ 
        y: '-10vh', 
        opacity: [0, 1, 1, 0],
        scale: [0.5, 1, 1.2, 0.8],
        x: [0, 20, -20, 0]
      }}
      transition={{ 
        duration: duration, 
        delay: delay, 
        repeat: Infinity, 
        ease: "linear" 
      }}
      style={{ 
        position: 'absolute', 
        left, 
        zIndex: 0,
        y: yOffset 
      }}
    >
      <Heart size={size} fill="currentColor" className="text-rose-400/40" />
    </motion.div>
  );
};

interface HeartData {
  id: number;
  left: string;
  delay: number;
  size: number;
  duration: number;
  parallaxFactor: number;
}

export default function App() {
  const [name, setName] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [yesSize, setYesSize] = useState(1);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);
  const [hearts, setHearts] = useState<HeartData[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Load name from URL if present
    const params = new URLSearchParams(window.location.search);
    const urlName = params.get('name');
    if (urlName) {
      const decodedName = decodeURIComponent(urlName);
      setName(decodedName);
      setDisplayName(decodedName);
    }

    // Generate some initial floating hearts with random parallax factors
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      size: 16 + Math.random() * 32,
      duration: 5 + Math.random() * 8,
      parallaxFactor: 0.5 + Math.random() * 1.5
    }));
    setHearts(newHearts);
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNameSubmit = () => {
    setDisplayName(name);
    // Update URL without reloading
    const newUrl = new URL(window.location.href);
    if (name) {
      newUrl.searchParams.set('name', name);
    } else {
      newUrl.searchParams.delete('name');
    }
    window.history.pushState({}, '', newUrl);
  };

  const handleNoHover = () => {
    const newX = (Math.random() - 0.5) * 300;
    const newY = (Math.random() - 0.5) * 300;
    setNoPosition({ x: newX, y: newY });
    setYesSize(prev => prev + 0.2);
  };

  const handleYes = () => {
    setIsAccepted(true);
    
    // Celebratory Fireworks-style burst
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#fb7185', '#f43f5e', '#e11d48', '#ffffff']
    };

    const fire = (particleRatio: number, opts: any) => {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    };

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });
    fire(0.2, {
      spread: 60,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
    
    // Continuous side cannons for 3 seconds
    const end = Date.now() + 3 * 1000;
    const sideColors = ['#fb7185', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: sideColors
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: sideColors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const reset = () => {
    setIsAccepted(false);
    setYesSize(1);
    setNoPosition({ x: 0, y: 0 });
    setName('');
    setDisplayName('');
    // Clear URL parameter
    const newUrl = new URL(window.location.href);
    newUrl.searchParams.delete('name');
    window.history.pushState({}, '', newUrl);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 animate-gradient -z-10" />
      
      {/* Floating Hearts Layer */}
      {hearts.map(heart => (
        <FloatingHeart 
          key={heart.id} 
          left={heart.left} 
          delay={heart.delay} 
          size={heart.size} 
          duration={heart.duration}
          parallaxFactor={heart.parallaxFactor}
        />
      ))}

      <main className="max-w-4xl w-full z-10 flex flex-col gap-12 items-center">
        
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center relative"
        >
          {/* Decorative Hero Hearts */}
          <div className="absolute inset-0 -z-10 pointer-events-none">
            {[
              { top: '-20px', left: '20%', delay: 0.2, size: 24 },
              { top: '40px', left: '80%', delay: 0.4, size: 18 },
              { top: '-10px', left: '70%', delay: 0.6, size: 20 },
              { top: '60px', left: '15%', delay: 0.8, size: 16 },
            ].map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.4, scale: 1 }}
                transition={{ delay: h.delay, duration: 1 }}
                style={{ position: 'absolute', top: h.top, left: h.left }}
              >
                <Heart size={h.size} fill="#fb7185" className="text-rose-300" />
              </motion.div>
            ))}
          </div>

          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <Heart size={80} fill="#e11d48" className="text-rose-600 drop-shadow-lg" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold text-rose-900 mb-4 tracking-tight">
            Happy Valentine's Day
          </h1>
          <p className="text-lg text-rose-700/80 font-medium">
            A special message just for you...
          </p>
        </motion.div>

        {/* Personalization Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-8 rounded-3xl w-full max-w-md flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <label 
              htmlFor="valentine-name-input"
              className="text-sm font-semibold uppercase tracking-wider text-rose-600"
            >
              Enter Your Name
            </label>
            <div className="relative">
              <input 
                id="valentine-name-input"
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Someone special..."
                className="w-full bg-white/50 border border-rose-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all"
                aria-required="true"
              />
              <button 
                onClick={handleNameSubmit}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors"
                aria-label="Update personalized name"
              >
                <Send size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          {displayName && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleCopyLink}
              className="flex items-center justify-center gap-2 text-sm font-medium text-rose-500 hover:text-rose-600 transition-all py-2.5 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-100 shadow-sm"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-emerald-500" /> Copied!
                </>
              ) : (
                <>
                  <Copy size={16} /> Copy Personalized Link
                </>
              )}
            </motion.button>
          )}

          <div aria-live="polite" className="min-h-[80px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {displayName && (
                <motion.div
                  key={displayName}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-center py-4"
                >
                  <span className="text-rose-400 text-sm italic block mb-1">To my dearest,</span>
                  <h2 className="text-5xl md:text-6xl font-script text-rose-600 drop-shadow-sm">
                    {displayName}
                  </h2>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Interactive Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass-dark p-12 rounded-[2.5rem] w-full max-w-2xl text-center relative"
        >
          {!isAccepted ? (
            <>
              <h3 className="text-3xl md:text-4xl font-bold text-rose-900 mb-12">
                Will you be my Valentine?
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-8 min-h-[100px]">
                <motion.button
                  style={{ scale: yesSize }}
                  onClick={handleYes}
                  className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 px-10 rounded-full shadow-lg shadow-rose-200 transition-colors flex items-center gap-2"
                >
                  <Heart fill="white" size={20} />
                  Yes!
                </motion.button>

                <motion.button
                  animate={{ x: noPosition.x, y: noPosition.y }}
                  onMouseEnter={handleNoHover}
                  className="bg-white/80 hover:bg-white text-rose-500 font-bold py-4 px-10 rounded-full border border-rose-200 shadow-sm transition-all"
                >
                  No
                </motion.button>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center mb-4">
                <Sparkles size={48} className="text-rose-500 animate-pulse" />
              </div>
              <h3 className="text-4xl font-bold text-rose-900">Yay! I knew it! ❤️</h3>
              
              {/* Love Letter Reveal */}
              <motion.div
                initial={{ rotateX: 90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="bg-white p-6 rounded-xl shadow-inner border border-rose-100 max-w-sm text-left relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-rose-400" />
                <p className="font-script text-2xl text-rose-700 leading-relaxed">
                  Dearest {displayName || 'Valentine'},
                  <br /><br />
                  Every moment with you feels like a dream. You make my heart skip a beat and my world so much brighter. Thank you for being mine!
                  <br /><br />
                  Forever yours,
                  <br />
                  Your Secret Admirer
                </p>
              </motion.div>

              <p className="text-rose-700 max-w-sm mx-auto mt-4">
                You've made this the best Valentine's Day ever. Can't wait to spend it with you!
              </p>
              <button 
                onClick={reset}
                className="mt-8 text-rose-400 hover:text-rose-600 flex items-center gap-2 text-sm font-medium transition-colors"
              >
                <RefreshCw size={14} /> Start Over
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* Extra Content for Scrolling & Parallax */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-6 mt-12"
        >
          <div className="glass p-6 rounded-2xl">
            <h4 className="font-bold text-rose-600 mb-2">Our Memories</h4>
            <p className="text-sm text-rose-700/70 italic">"Every second with you is a treasure I keep in my heart."</p>
          </div>
          <div className="glass p-6 rounded-2xl">
            <h4 className="font-bold text-rose-600 mb-2">Future Dreams</h4>
            <p className="text-sm text-rose-700/70 italic">"I can't wait for all the adventures we'll have together."</p>
          </div>
          <div className="glass p-6 rounded-2xl md:col-span-2">
            <h4 className="font-bold text-rose-600 mb-2">A Promise</h4>
            <p className="text-sm text-rose-700/70 italic">"I promise to always be there for you, through thick and thin, with all my love."</p>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-24 pb-12 text-rose-400/60 text-sm font-medium">
          Made with love &bull; 2026
        </footer>
      </main>

      {/* Decorative corners */}
      <div className="fixed top-0 left-0 p-8 opacity-20 pointer-events-none">
        <Heart size={120} className="text-rose-300 rotate-12" />
      </div>
      <div className="fixed bottom-0 right-0 p-8 opacity-20 pointer-events-none">
        <Heart size={120} className="text-rose-300 -rotate-12" />
      </div>
    </div>
  );
}
