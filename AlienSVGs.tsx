import React from 'react';
import { motion } from 'motion/react';

// 1. Green Octopus/Squid Alien with Rainbow Halo
export const GreenOctopusAlien = ({ className = "w-24 h-24", size = 96 }: { className?: string, size?: number }) => {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <motion.div 
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full flex flex-col items-center justify-center select-none"
      >
        {/* Rainbow Halo */}
        <div className="absolute top-[8%] w-[80%] h-[15%] rounded-full border-[3px] border-dashed border-[#00f0ff] bg-gradient-to-r from-[#ff00a0] via-[#fff300] to-[#00f0ff] opacity-80 animate-spin" style={{ animationDuration: '8s' }} />
        
        {/* Alien Body */}
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-[#00ff66] drop-shadow-[0_0_8px_rgba(0,255,102,0.6)]">
          {/* Head */}
          <ellipse cx="50" cy="50" rx="30" ry="24" stroke="#000" strokeWidth="3" />
          
          {/* Antennae */}
          <path d="M40 28 L30 15" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <circle cx="28" cy="13" r="5" fill="#ff00a0" stroke="#000" strokeWidth="2" />
          
          <path d="M60 28 L70 15" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <circle cx="72" cy="13" r="5" fill="#ff00a0" stroke="#000" strokeWidth="2" />

          {/* Eyes */}
          <ellipse cx="38" cy="48" rx="10" ry="12" fill="#000" />
          <ellipse cx="62" cy="48" rx="10" ry="12" fill="#000" />
          {/* Highlights */}
          <circle cx="36" cy="44" r="3.5" fill="#fff" />
          <circle cx="41" cy="52" r="1.5" fill="#fff" />
          <circle cx="60" cy="44" r="3.5" fill="#fff" />
          <circle cx="65" cy="52" r="1.5" fill="#fff" />

          {/* Cheeks */}
          <ellipse cx="26" cy="55" rx="4" ry="2.5" fill="#ff007f" opacity="0.7" />
          <ellipse cx="74" cy="55" rx="4" ry="2.5" fill="#ff007f" opacity="0.7" />

          {/* Mouth */}
          <path d="M 46 62 Q 50 66 54 62" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />

          {/* Tentacles */}
          <path d="M30 72 Q 22 84 32 82 Q 35 76 36 72" stroke="#000" strokeWidth="3" fill="#00ff66" />
          <path d="M42 74 Q 45 88 50 86 Q 52 78 52 74" stroke="#000" strokeWidth="3" fill="#00ff66" />
          <path d="M58 74 Q 63 88 68 86 Q 66 78 64 74" stroke="#000" strokeWidth="3" fill="#00ff66" />
          <path d="M70 72 Q 78 84 68 82 Q 65 76 64 72" stroke="#000" strokeWidth="3" fill="#00ff66" />
        </svg>
      </motion.div>
    </div>
  );
};

// 2. Cute Pink Fluffy Cloud Alien with Antennae
export const PinkCloudAlien = ({ className = "w-24 h-24", size = 96 }: { className?: string, size?: number }) => {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <motion.div 
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full flex items-center justify-center select-none"
      >
        {/* Background Crater/Asteroid */}
        <div className="absolute right-[5%] bottom-[10%] w-[35px] h-[35px] rounded-full bg-[#8395a7] opacity-40 border border-[#000] shadow-inner flex items-center justify-center" style={{ imageRendering: 'pixelated' }}>
          <div className="w-[8px] h-[8px] rounded-full bg-[#57606f] absolute top-[20%] left-[20%]" />
          <div className="w-[5px] h-[5px] rounded-full bg-[#57606f] absolute bottom-[25%] right-[20%]" />
        </div>
        
        {/* Cloud Body */}
        <svg viewBox="0 0 100 100" className="w-[85%] h-[85%] fill-current text-[#ffb0b0]" style={{ filter: 'drop-shadow(0 0 8px rgba(255,112,160,0.5))' }}>
          {/* Antennae */}
          <path d="M42 30 Q 30 18 35 12" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="35" cy="11" r="4.5" fill="#00ff66" stroke="#000" strokeWidth="2" />
          
          <path d="M58 30 Q 70 18 65 12" stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="65" cy="11" r="4.5" fill="#00ff66" stroke="#000" strokeWidth="2" />

          {/* Bubble Outlines for Fluffy Cloud */}
          <g stroke="#000" strokeWidth="3" strokeMiterlimit="10">
            <circle cx="50" cy="50" r="22" />
            <circle cx="34" cy="56" r="16" />
            <circle cx="66" cy="56" r="16" />
            <circle cx="38" cy="42" r="14" />
            <circle cx="62" cy="42" r="14" />
            <rect x="25" y="45" width="50" height="24" stroke="none" fill="#ffb0b0" />
            {/* fill inner covers */}
            <circle cx="50" cy="50" r="21" stroke="none" />
            <circle cx="34" cy="56" r="15" stroke="none" />
            <circle cx="66" cy="56" r="15" stroke="none" />
            <circle cx="38" cy="42" r="13" stroke="none" />
            <circle cx="62" cy="42" r="13" stroke="none" />
          </g>

          {/* Cute face eyes */}
          <path d="M 32 46 L 40 46" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <path d="M 60 46 L 68 46" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="36" cy="48" rx="2.5" ry="3.5" fill="#000" />
          <ellipse cx="64" cy="48" rx="2.5" ry="3.5" fill="#000" />
          {/* Highlights */}
          <circle cx="35.5" cy="46.5" r="1" fill="#fff" />
          <circle cx="63.5" cy="46.5" r="1" fill="#fff" />

          {/* Blush */}
          <circle cx="30" cy="54" r="4.5" fill="#ff2a85" opacity="0.6" />
          <circle cx="70" cy="54" r="4.5" fill="#ff2a85" opacity="0.6" />

          {/* Cute cat mouth */}
          <path d="M 46 54 C 47 52, 49 52, 50 54 C 51 52, 53 52, 54 54" stroke="#000" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      </motion.div>
    </div>
  );
};

// 3. Cute Green Alien with Mushroom Hat
export const MushroomHatAlien = ({ className = "w-24 h-24", size = 96 }: { className?: string, size?: number }) => {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <motion.div 
        animate={{ y: [0, -4, 0], rotate: [0, 2, -2, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full flex flex-col items-center justify-center select-none"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
          {/* Alien Body */}
          <ellipse cx="50" cy="62" rx="22" ry="18" fill="#00ff66" stroke="#000" strokeWidth="3" />
          
          {/* Mushroom Hat */}
          <path d="M22 48 C22 24, 78 24, 78 48 C78 52, 22 52, 22 48 Z" fill="#ff2a85" stroke="#000" strokeWidth="3" />
          {/* Mushroom Cap dots */}
          <ellipse cx="32" cy="38" rx="5" ry="3.5" fill="#fff" />
          <ellipse cx="50" cy="32" rx="6" ry="4" fill="#fff" />
          <ellipse cx="68" cy="38" rx="5" ry="3.5" fill="#fff" />
          <ellipse cx="40" cy="46" rx="3.5" ry="2.5" fill="#fff" />
          <ellipse cx="60" cy="46" rx="3.5" ry="2.5" fill="#fff" />

          {/* Little hands */}
          <circle cx="24" cy="64" r="4.5" fill="#00ff66" stroke="#000" strokeWidth="2" />
          <circle cx="76" cy="64" r="4.5" fill="#00ff66" stroke="#000" strokeWidth="2" />

          {/* Eyes */}
          <ellipse cx="40" cy="62" rx="6" ry="8" fill="#000" />
          <ellipse cx="60" cy="62" rx="6" ry="8" fill="#000" />
          <circle cx="38" cy="59" r="2" fill="#fff" />
          <circle cx="58" cy="59" r="2" fill="#fff" />

          {/* Cute Open Mouth */}
          <rect x="47" y="68" width="6" height="5" rx="3" fill="#3a001a" stroke="#000" strokeWidth="2" />
        </svg>
      </motion.div>
    </div>
  );
};

// 4. Hedgehog Spikes Alien (Spike-hedgehog crawler)
export const HedgehogSpikeAlien = ({ className = "w-24 h-24", size = 96 }: { className?: string, size?: number }) => {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <motion.div 
        animate={{ y: [0, 5, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full flex items-center justify-center select-none"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Brown spiked crown backing */}
          <g stroke="#000" strokeWidth="3" fill="#6f4e37">
            {/* Spikes */}
            <polygon points="50,15 35,32 65,32" />
            <polygon points="25,25 22,45 42,38" />
            <polygon points="75,25 78,45 58,38" />
            <polygon points="12,42 20,60 30,50" />
            <polygon points="88,42 80,60 70,50" />
            <polygon points="10,65 28,75 22,58" />
            <polygon points="90,65 72,75 78,58" />
            <polygon points="25,82 50,78 35,65" />
            <polygon points="75,82 50,78 65,65" />
          </g>

          {/* Inner Alien Head */}
          <ellipse cx="50" cy="55" rx="25" ry="20" fill="#00ff66" stroke="#000" strokeWidth="3" />
          
          {/* Eyes */}
          <ellipse cx="40" cy="52" rx="8" ry="10" fill="#000" />
          <ellipse cx="60" cy="52" rx="8" ry="10" fill="#000" />
          <circle cx="38" cy="49" r="2.5" fill="#fff" />
          <circle cx="58" cy="49" r="2.5" fill="#fff" />
          <circle cx="42" cy="55" r="1" fill="#fff" />
          <circle cx="62" cy="55" r="1" fill="#fff" />

          {/* Cheeks */}
          <circle cx="28" cy="58" r="3" fill="#ff00a0" opacity="0.6" />
          <circle cx="72" cy="58" r="3" fill="#ff00a0" opacity="0.6" />

          {/* Teeny tiny mouth */}
          <path d="M47 62 H53" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />

          {/* Little green feet */}
          <ellipse cx="38" cy="74" rx="5" ry="3.5" fill="#00ff66" stroke="#000" strokeWidth="2" />
          <ellipse cx="62" cy="74" rx="5" ry="3.5" fill="#00ff66" stroke="#000" strokeWidth="2" />
        </svg>
      </motion.div>
    </div>
  );
};

// 5. Classic Cute Star-Snail / Bug Alien with Yellow Flowers
export const SnailFlowerAlien = ({ className = "w-24 h-24", size = 96 }: { className?: string, size?: number }) => {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <motion.div 
        animate={{ y: [0, -3, 3, 0], rotate: [0, -3, 3, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full flex items-center justify-center select-none"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Shell / Flower Cluster */}
          <circle cx="36" cy="62" r="18" fill="#ffd32a" stroke="#000" strokeWidth="3" />
          <circle cx="36" cy="62" r="12" fill="#ff9f1a" stroke="#000" strokeWidth="2" strokeDasharray="3 3" />

          {/* Snail Body (Green Alien) */}
          <path d="M 20 74 L 75 74 C 82 74, 85 64, 80 56 C 75 48, 62 48, 62 56 L 30 56 Z" fill="#00ff66" stroke="#000" strokeWidth="3" />

          {/* Eyes (On stalks) */}
          <path d="M 68 50 L 63 32" stroke="#000" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="62" cy="30" r="7" fill="#00ff66" stroke="#000" strokeWidth="2.5" />
          <circle cx="62" cy="30" r="3" fill="#000" />

          <path d="M 76 50 L 81 32" stroke="#000" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="82" cy="30" r="7" fill="#00ff66" stroke="#000" strokeWidth="2.5" />
          <circle cx="82" cy="30" r="3" fill="#000" />

          {/* Cute Face details on body */}
          {/* Rosy blush */}
          <circle cx="70" cy="56" r="2.5" fill="#ff00a0" opacity="0.7" />
          {/* Mouth */}
          <path d="M 74 61 Q 76 65 78 61" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Yellow Flower antenna at back */}
          <path d="M 32 46 L 26 34" stroke="#000" strokeWidth="2" />
          <circle cx="24" cy="32" r="4.5" fill="#fff200" stroke="#000" strokeWidth="1.5" />
          <ellipse cx="20" cy="32" rx="2" ry="3" fill="#ff00a0" />
          <ellipse cx="28" cy="32" rx="2" ry="3" fill="#ff00a0" />
          <ellipse cx="24" cy="28" rx="3" ry="2" fill="#ff00a0" />
          <ellipse cx="24" cy="36" rx="3" ry="2" fill="#ff00a0" />
        </svg>
      </motion.div>
    </div>
  );
};

// 6. Cute Pixel-art Styled Rocket Ship
export const PixelRocketShip = ({ className = "w-24 h-24", size = 96 }: { className?: string, size?: number }) => {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <motion.div 
        animate={{ 
          y: [0, -8, 2, -10, 0],
          x: [0, 4, -4, 2, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="w-full h-full flex flex-col items-center justify-center select-none"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Fire Particles (Animated) */}
          <motion.g
            animate={{ opacity: [1, 0.5, 0.8, 0.3, 1], scale: [1, 1.2, 0.9, 1.1, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            <polygon points="40,75 50,98 60,75 50,82" fill="#ff00a0" />
            <polygon points="44,75 50,90 56,75" fill="#fff300" />
          </motion.g>

          {/* Rocket Body */}
          {/* Fins */}
          <polygon points="28,72 35,55 40,72" fill="#ff00a0" stroke="#000" strokeWidth="3" />
          <polygon points="72,72 65,55 60,72" fill="#ff00a0" stroke="#000" strokeWidth="3" />

          {/* Main Fuselage */}
          <path d="M 38 72 L 38 42 C 38 25, 50 12, 50 12 C 50 12, 62 25, 62 42 L 62 72 Z" fill="#fff" stroke="#000" strokeWidth="3.5" strokeLinejoin="miter" />
          
          {/* Nosecap */}
          <path d="M 38 42 C 38 25, 50 12, 50 12 C 50 12, 62 25, 62 42 Z" fill="#ff00a0" stroke="#000" strokeWidth="3" />

          {/* Pixel grid decals */}
          <line x1="38" y1="52" x2="62" y2="52" stroke="#000" strokeWidth="3" />
          <line x1="38" y1="62" x2="62" y2="62" stroke="#000" strokeWidth="3" />

          {/* Cute Round Port window */}
          <circle cx="50" cy="48" r="7" fill="#00f0ff" stroke="#000" strokeWidth="3" />
          {/* Specular */}
          <circle cx="48" cy="46" r="2" fill="#fff" />

          {/* Small star icon on ship */}
          <path d="M 50 56 L 51 59 L 54 59 L 52 61 L 53 64 L 50 62 L 47 64 L 48 61 L 46 59 L 49 59 Z" fill="#fff300" />
        </svg>
      </motion.div>
    </div>
  );
};
