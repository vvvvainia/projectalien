import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Settings, 
  Heart, 
  BookOpen, 
  ArrowRight, 
  Compass, 
  Music,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  X,
  User,
  Star,
  Award,
  ShieldCheck,
  Trophy,
  Filter,
  Users,
  Moon,
  Info,
  RefreshCw,
  Sliders,
  Radio,
  FileText,
  Search,
  ArrowUpDown,
  Calendar,
  BarChart3
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  Tooltip
} from 'recharts';
import { askPearlPrincess } from './services/geminiService';
import { saveResult, getResults, clearAllResults, PearlResult } from './services/resultService';
import { 
  AppState, 
  PlayerScore, 
  ROUND1_SCENARIOS, 
  ROUND2_SCENARIOS, 
  THEME_LABELS, 
  ADVANTAGE_ROLES, 
  CHARACTER_ROLES,
  PAMPHLETS,
  RadarPoint,
  StoryScenario
} from './types.ts';
import { 
  GreenOctopusAlien, 
  PinkCloudAlien, 
  MushroomHatAlien, 
  HedgehogSpikeAlien, 
  SnailFlowerAlien, 
  PixelRocketShip 
} from './components/AlienSVGs';

// Helper to look up alien SVGs by theme name
const getAlienSVG = (themeName: string, size = 180) => {
  switch (themeName) {
    case 'knowledge':
      return <GreenOctopusAlien size={size} />;
    case 'hormones':
      return <PinkCloudAlien size={size} />;
    case 'hygiene':
      return <SnailFlowerAlien size={size} />;
    case 'products':
      return <MushroomHatAlien size={size} />;
    case 'scenario':
      return <HedgehogSpikeAlien size={size} />;
    default:
      return <PixelRocketShip size={size} />;
  }
};

// Help map theme to glow colors
const getThemeColorClass = (themeName: string, type: 'text' | 'border' | 'bg' | 'glow') => {
  const mapping: Record<string, { text: string, border: string, bg: string, glow: string }> = {
    knowledge: { text: 'text-[#00ff66]', border: 'border-[#00ff66]', bg: 'bg-[#00ff66]/10', glow: 'glowing-text-green' },
    hormones: { text: 'text-[#ffb0b0]', border: 'border-[#ffb0b0]', bg: 'bg-[#ffb0b0]/10', glow: 'glowing-text-pink' },
    hygiene: { text: 'text-[#ffd32a]', border: 'border-[#ffd32a]', bg: 'bg-[#ffd32a]/10', glow: 'glowing-text-cyan' },
    products: { text: 'text-[#ff00a0]', border: 'border-[#ff00a0]', bg: 'bg-[#ff00a0]/10', glow: 'glowing-text-pink' },
    scenario: { text: 'text-[#00f0ff]', border: 'border-[#00f0ff]', bg: 'bg-[#00f0ff]/10', glow: 'glowing-text-cyan' },
  };
  return mapping[themeName]?.[type] || 'text-[#00ff66] border-[#00ff66] bg-[#00ff66]/10';
};

// --- Custom Designed Components in retro style ---

const RetroContainer = ({ children, className = '', color = 'purple' }: any) => {
  const borderColors: Record<string, string> = {
    purple: 'border-[#9d4edd] shadow-[#fa26a0]',
    green: 'border-[#00ff66] shadow-[#a020f0]',
    pink: 'border-[#ff00a0] shadow-[#00f0ff]',
    cyan: 'border-[#00f0ff] shadow-[#ffd32a]',
  };
  return (
    <div className={`p-8 bg-[#12102e] border-4 rounded-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${borderColors[color] || borderColors.purple} ${className}`}>
      {children}
    </div>
  );
};

// --- Character Result Card (Cute Retro capsule container) ---
const CharacterResultCard = ({ role }: { role: any }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="relative overflow-hidden border-4 border-[#00ff66] bg-[#0f1d15] p-6 rounded-2xl shadow-[6px_6px_0px_0px_#9d4edd] max-w-[300px] mx-auto text-center"
  >
    <div className="absolute top-2 right-2 flex gap-1">
      <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
      <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
    </div>

    <span className="inline-block text-[9px] px-3 py-1 font-mono uppercase bg-[#00ff66] text-[#070612] font-bold rounded-md tracking-wider mb-4">
      SUCCESSFULLY DECODED
    </span>

    <div className="flex justify-center items-center h-44 mb-6 relative">
      {/* Target scanning line */}
      <div className="absolute left-0 right-0 h-0.5 bg-[#00ff66]/40 shadow-[0_0_8px_#00ff66] z-10 animate-bounce" />
      
      {/* Dynamic Animated Alien component */}
      {getAlienSVG(role.theme, 150)}
    </div>

    <div className="space-y-4">
      <h3 className="text-xl font-display font-bold text-[#00ff66] glowing-text-green tracking-wide">
        {role.name.split(' (')[0]}
      </h3>
      <p className="text-xs font-serif text-slate-300 leading-relaxed font-semibold">
        {role.description}
      </p>
    </div>
  </motion.div>
);

const RadarLayout = ({ data, title, description, children }: { data: RadarPoint[], title: string, description: string, children?: React.ReactNode }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-6xl mx-auto py-8 flex flex-col lg:flex-row items-center gap-12"
  >
    <div className="flex-1 space-y-8">
      <div className="space-y-4 text-left">
        <span className="text-[#ff00a0] font-display font-bold text-xs uppercase tracking-widest block">
          ▲ Assessment Matrix Analyser
        </span>
        <h2 className="text-4xl font-display text-[#00ff66] glowing-text-green tracking-tight leading-tight uppercase">
          {title}
        </h2>
      </div>
      <p className="text-[#a0a5cf] font-serif leading-relaxed text-lg">{description}</p>
      {children}
    </div>
    
    {/* Console styling for radar chart */}
    <div className="w-full lg:w-[480px] aspect-square bg-[#0e0c25] border-4 border-[#00f0ff] rounded-2xl p-6 shadow-[6px_6px_0px_0px_#ff00a0] relative">
      <div className="absolute top-2 left-2 text-[#00f0ff] font-mono text-[9px] tracking-widest">GRID-RECHART V8.2</div>
      <div className="absolute bottom-2 right-2 text-[#ff00a0] font-mono text-[9px] tracking-widest">STATUS: ENGAGED</div>
      
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
          <PolarGrid stroke="#ff00a0" strokeDasharray="3 3" opacity={0.4} />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#00ff66', fontSize: 13, fontWeight: 700, fontFamily: 'Zen Maru Gothic' }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          {data[0].B !== undefined && (
            <Radar
              name="第一輪探索"
              dataKey="A"
              stroke="#00f0ff"
              fill="#00f0ff"
              fillOpacity={0.2}
              strokeWidth={2}
            />
          )}
          <Radar
            name={data[0].B !== undefined ? "第二輪進展" : "防護特質值"}
            dataKey={data[0].B !== undefined ? "B" : "A"}
            stroke="#ff00a0"
            fill="#ff00a0"
            fillOpacity={0.4}
            strokeWidth={3}
          />
          {data[0].B !== undefined && <Legend wrapperStyle={{ paddingTop: '20px', fontSize: '11px', fontFamily: 'monospace', color: '#fff' }} />}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

const ScenarioIllustration = ({ scenarioId }: { scenarioId: string }) => {
  // Scenario 1: Cozy couch comfort (Min on sofa holding hot water bottle, cup of tea, cozy wallpaper)
  if (scenarioId === 'r1s1') {
    return (
      <svg viewBox="0 0 400 200" className="w-full h-full">
        {/* Sky/Outer frame background with cozy pastel wallpaper */}
        <rect width="400" height="200" fill="#fcf8f2" />
        
        {/* Soft striped wallpaper */}
        <line x1="10" y1="0" x2="10" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="40" y1="0" x2="40" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="70" y1="0" x2="70" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="100" y1="0" x2="100" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="130" y1="0" x2="130" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="160" y1="0" x2="160" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="190" y1="0" x2="190" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="220" y1="0" x2="220" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="250" y1="0" x2="250" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="280" y1="0" x2="280" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="310" y1="0" x2="310" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="340" y1="0" x2="340" y2="200" stroke="#f6ede0" strokeWidth="4" />
        <line x1="370" y1="0" x2="370" y2="200" stroke="#f6ede0" strokeWidth="4" />

        {/* Cozy Wooden Floor (16-bit style blocks) */}
        <rect x="0" y="145" width="400" height="55" fill="#caa585" stroke="#1d1105" strokeWidth="3" />
        <line x1="0" y1="165" x2="400" y2="165" stroke="#906541" strokeWidth="2" strokeDasharray="16 8" />
        <line x1="0" y1="185" x2="400" y2="185" stroke="#906541" strokeWidth="2" strokeDasharray="8 12" />

        {/* Hanging Picture Frame */}
        <rect x="50" y="25" width="55" height="40" fill="#facc15" stroke="#1d1105" strokeWidth="3.5" rx="3" />
        <rect x="58" y="32" width="39" height="26" fill="#67e8f9" />
        <circle cx="78" cy="45" r="5" fill="#fb7185" />

        {/* Cozy Lamp */}
        <rect x="330" y="50" width="4" height="95" fill="#1d1105" />
        <path d="M 315,50 L 349,50 L 359,25 L 305,25 Z" fill="#eb4367" stroke="#1d1105" strokeWidth="3" />
        <ellipse cx="332" cy="25" rx="2" ry="4" stroke="#1d1105" strokeWidth="1.5" fill="#facc15" />
        
        {/* Warm Lamp Light Glow */}
        <polygon points="305,53 359,53 390,145 270,145" fill="#fef08a" opacity="0.18" />

        {/* Small Tea Table with Steam Mug */}
        <rect x="235" y="115" width="45" height="12" fill="#854d0e" stroke="#1d1105" strokeWidth="3" rx="2" />
        <rect x="245" y="127" width="6" height="20" fill="#1d1105" />
        <rect x="264" y="127" width="6" height="20" fill="#1d1105" stroke="#1d1105" strokeWidth="1" />
        {/* Tea Mug */}
        <rect x="250" y="98" width="15" height="17" fill="#f43f5e" stroke="#1d1105" strokeWidth="2.5" rx="2.5" />
        <path d="M 265,103 C 269,103 269,110 265,110" fill="none" stroke="#1d1105" strokeWidth="2" />
        {/* Steam waves */}
        <path d="M 254,92 Q 257,85 254,78" fill="none" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" />
        <path d="M 261,92 Q 264,85 261,78" fill="none" stroke="#fb7185" strokeWidth="2.5" strokeLinecap="round" className="animate-pulse" style={{ animationDelay: '0.4s' }} />

        {/* Lovely 16-bit couch */}
        <rect x="110" y="95" width="115" height="52" fill="#c084fc" stroke="#1d1105" strokeWidth="3.5" rx="6" />
        <rect x="120" y="115" width="95" height="32" fill="#a855f7" stroke="#1d1105" strokeWidth="3" rx="4" />
        <rect x="98" y="110" width="16" height="37" fill="#c084fc" stroke="#1d1105" strokeWidth="3.5" rx="4" />
        <rect x="221" y="110" width="16" height="37" fill="#c084fc" stroke="#1d1105" strokeWidth="3.5" rx="4" />

        {/* Min (Sitting on couch holding cute hot-water bottle over belly) */}
        {/* Head & Hair */}
        <circle cx="168" cy="80" r="14" fill="#fcba03" stroke="#1d1105" strokeWidth="3" /> {/* Skin */}
        <path d="M 152,78 C 151,62 185,62 184,78 C 185,84 182,94 182,94 L 154,94 Z" fill="#1e1b4b" stroke="#1d1105" strokeWidth="3" /> {/* Hair back */}
        <rect x="156" y="65" width="24" height="12" fill="#1e1b4b" stroke="#1d1105" strokeWidth="2.5" rx="3" /> {/* Hair bangs */}
        <circle cx="163" cy="80" r="1.5" fill="#1d1105" /> {/* Eye L */}
        <circle cx="173" cy="80" r="1.5" fill="#1d1105" /> {/* Eye R */}
        <path d="M 166,85 Q 168,88 170,85" stroke="#1d1105" strokeWidth="1.5" fill="none" /> {/* Smile */}
        <circle cx="159" cy="83" r="2.5" fill="#f43f5e" opacity="0.6" /> {/* Blush */}
        <circle cx="177" cy="83" r="2.5" fill="#f43f5e" opacity="0.6" /> {/* Blush */}

        {/* Cozy Pajamas & Hot Water Bottle */}
        <rect x="150" y="92" width="36" height="36" fill="#ec4899" stroke="#1d1105" strokeWidth="3" rx="6" />
        <rect x="158" y="110" width="20" height="15" fill="#fb923c" stroke="#1d1105" strokeWidth="2.5" rx="2" className="animate-pulse" /> {/* Warming bag */}
        <rect x="165" y="106" width="6" height="5" fill="#1d1105" /> {/* Bottle cap */}
         {/* Cozy blanket on knees */}
        <path d="M 140,120 L 196,120 L 196,145 L 140,145 Z" fill="#fbbf24" stroke="#1d1105" strokeWidth="3" rx="4" />
        <ellipse cx="155" cy="132" rx="3" ry="2" fill="#f59e0b" />
        <ellipse cx="180" cy="132" rx="3" ry="2" fill="#f59e0b" />

        {/* Sparkles / Pain waves of Day 1 (Healing energy) */}
        <polygon points="120,60 125,65 130,60 125,55" fill="#facc15" className="animate-pulse" />
        <polygon points="215,65 218,70 221,65 218,60" fill="#facc15" className="animate-pulse" style={{ animationDelay: '0.6s' }} />

        {/* Humorous HUD Title */}
        <rect x="110" y="8" width="180" height="18" fill="#18181b" stroke="#1d1105" strokeWidth="2.5" rx="4" />
        <text x="200" y="21" fill="#4ade80" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle" letterSpacing="1">
          ✦ DAY 1: RELAX STATION ✦
        </text>
      </svg>
    );
  }

  // Scenario 2: Demolition of the uterine tower (Cute Castle scaffolding under careful renovation)
  if (scenarioId === 'r1s2') {
    return (
      <svg viewBox="0 0 400 200" className="w-full h-full">
        {/* Outer background sunset pink sky */}
        <rect width="400" height="200" fill="#fdf0f4" />
        <circle cx="330" cy="50" r="25" fill="#fee2e2" opacity="0.7" />
        <circle cx="70" cy="60" r="18" fill="#fee2e2" opacity="0.5" />

        {/* Mountain with retro grass spikes */}
        <polygon points="0,150 140,110 260,110 400,150 400,200 0,200" fill="#a7f3d0" stroke="#065f46" strokeWidth="3" />
        
        {/* Grass Tufts */}
        <polygon points="80,140 83,132 86,140" fill="#047857" />
        <polygon points="85,140 88,128 91,140" fill="#047857" />
        <polygon points="310,144 313,136 316,144" fill="#047857" />

        {/* The Pink Uterine Tower (Castle Tower) */}
        <g transform="translate(150, 25)">
          {/* Main Tower Column */}
          <rect x="25" y="30" width="50" height="100" fill="#fbcfe8" stroke="#1e1b4b" strokeWidth="3" />
          <rect x="33" y="40" width="34" height="85" fill="#f472b6" />
          
          {/* Windows inside tower */}
          <rect x="43" y="55" width="14" height="20" rx="7" fill="#1e1b4b" />
          <rect x="43" y="85" width="14" height="20" rx="7" fill="#1e1b4b" />

          {/* Tower Castle battlements */}
          <polygon points="15,30 85,30 80,10 20,10" fill="#f472b6" stroke="#1e1b4b" strokeWidth="3" />
          <rect x="25" y="10" width="10" height="10" fill="#1e1b4b" />
          <rect x="45" y="10" width="10" height="10" fill="#1e1b4b" />
          <rect x="65" y="10" width="10" height="10" fill="#1e1b4b" />

          {/* Wood Scaffolding & Ladder for "Demolition Repair" */}
          <line x1="10" y1="120" x2="10" y2="45" stroke="#78350f" strokeWidth="3" />
          <line x1="90" y1="120" x2="90" y2="45" stroke="#78350f" strokeWidth="3" />
          {/* Cross lines of scaffolding */}
          <line x1="10" y1="55" x2="90" y2="55" stroke="#78350f" strokeWidth="2.5" />
          <line x1="10" y1="90" x2="90" y2="90" stroke="#78350f" strokeWidth="2.5" />
          <line x1="10" y1="115" x2="90" y2="115" stroke="#78350f" strokeWidth="2.5" />
          
          <line x1="10" y1="55" x2="90" y2="90" stroke="#b45309" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="90" y1="55" x2="10" y2="90" stroke="#b45309" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Cute Sign: "UNDER RENOVATION!" */}
          <rect x="-10" y="65" width="48" height="22" fill="#fffbeb" stroke="#78350f" strokeWidth="2" rx="2" rotate="-5" />
          <text x="14" y="79" fill="#78350f" fontSize="7" fontFamily="sans-serif" fontWeight="black" textAnchor="middle">REBUILD</text>

          {/* Cute Helper Alien with standard custom color badge & construction hat */}
          <g transform="translate(100, 75)" className="animate-bounce" style={{ animationDuration: '2.5s' }}>
            <circle cx="0" cy="0" r="15" fill="#a855f7" stroke="#1d1105" strokeWidth="2.5" />
            <ellipse cx="0" cy="-3" rx="7" ry="4" fill="#60a5fa" /> {/* visor */}
            {/* Hard-Hat */}
            <path d="M-11,-10 C-11,-18 11,-18 11,-10 Z" fill="#facc15" stroke="#1d1105" strokeWidth="2" />
            <rect x="-2" y="-19" width="4" height="4" fill="#ef4444" />
          </g>
        </g>

        {/* Twinkling stars */}
        <polygon points="50,45 52,51 58,52 52,53 50,59 48,53 42,52 48,51" fill="#facc15" className="animate-pulse" />
        <polygon points="340,95 342,99 347,100 342,101 340,105 338,101 333,100 338,99" fill="#facc15" className="animate-pulse" style={{ animationDelay: '0.9s' }} />

        {/* Falling hormones indicators */}
        <g transform="translate(45, 100)">
          <path d="M 0,0 L 25,15 M 25,5 C 25,8 25,15 25,15 L 15,15" fill="none" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" className="animate-bounce" />
          <text x="32" y="12" fill="#e11d48" fontSize="8" fontFamily="sans-serif" fontWeight="bold">HORMONE ▼</text>
        </g>

        {/* Title Bar */}
        <rect x="110" y="8" width="180" height="18" fill="#18181b" stroke="#1d1105" strokeWidth="2.5" rx="4" />
        <text x="200" y="21" fill="#f472b6" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle" letterSpacing="1">
          ✦ TOWER SECRET CLEANUP ✦
        </text>
      </svg>
    );
  }

  // Scenario 3: Bakery & Sweet Treats Day 3 (Water gate release scale illusion)
  if (scenarioId === 'r1s3') {
    return (
      <svg viewBox="0 0 400 200" className="w-full h-full">
        {/* Cozy Checkerboard wallpaper background */}
        <rect width="400" height="200" fill="#fff5f5" />
        {/* Soft checkerboard boxes */}
        <rect x="0" y="0" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="80" y="0" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="160" y="0" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="240" y="0" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="320" y="0" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="40" y="40" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="120" y="40" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="200" y="40" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="280" y="40" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="360" y="40" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="0" y="80" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="80" y="80" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="160" y="80" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="240" y="80" width="40" height="40" fill="#ffe4e6" opacity="0.3" />
        <rect x="320" y="80" width="40" height="40" fill="#ffe4e6" opacity="0.3" />

        {/* Kitchen Wood Table Counter */}
        <rect x="0" y="125" width="400" height="75" fill="#854d0e" stroke="#1d1105" strokeWidth="4" />
        <rect x="0" y="125" width="400" height="12" fill="#a16207" />

        {/* Shelf decoration with small flower in vase */}
        <rect x="10" y="35" width="60" height="8" fill="#a16207" stroke="#1d1105" strokeWidth="2.5" rx="1.5" />
        {/* Flower pot */}
        <rect x="28" y="13" width="22" height="22" fill="#fb923c" stroke="#1d1105" strokeWidth="2.5" rx="2" />
        <circle cx="39" cy="5" r="4.5" fill="#f43f5e" />
        <circle cx="34" cy="5" r="4" fill="#fb7185" />
        <circle cx="44" cy="5" r="4" fill="#fb7185" />

        {/* Tasty Bakery Delights on Table */}
        {/* 1. Giant Strawberry Donut */}
        <circle cx="110" cy="110" r="28" fill="#f472b6" stroke="#1d1105" strokeWidth="3.5" className="animate-bounce" style={{ animationDuration: '3.1s' }} />
        <circle cx="110" cy="110" r="10" fill="#854d0e" stroke="#1d1105" strokeWidth="3" /> {/* donut hole */}
        <circle cx="100" cy="98" r="2" fill="#ffffff" />
        <circle cx="120" cy="102" r="2" fill="#facc15" />
        <circle cx="114" cy="120" r="2.5" fill="#38bdf8" />
        <circle cx="102" cy="116" r="2" fill="#4ade80" />

        {/* 2. Cupcake with Cherry */}
        <g transform="translate(195, 95)" className="animate-bounce" style={{ animationDuration: '2.5s', animationDelay: '0.3s' }}>
          <path d="M 5,30 L 35,30 L 30,50 L 10,50 Z" fill="#fed7aa" stroke="#1d1105" strokeWidth="3" />
          <rect x="15" y="30" width="3" height="20" fill="#ea580c" />
          <rect x="23" y="30" width="3" height="20" fill="#ea580c" />
          {/* Fluffy pink cream cream */}
          <path d="M 0,30 C 0,15 40,15 40,30 Z" fill="#fdf2f8" stroke="#1d1105" strokeWidth="3" />
          <circle cx="20" cy="14" r="10" fill="#fbcfe8" />
          {/* Cherry */}
          <circle cx="20" cy="5" r="5" fill="#e11d48" stroke="#1d1105" strokeWidth="2" />
          <path d="M 20,2 Q 25,-8 32,-4" fill="none" stroke="#1d1105" strokeWidth="1.5" />
        </g>

        {/* 3. Delicious French Fries bucket */}
        <g transform="translate(275, 105)">
          <path d="M 4,40 L 36,40 L 30,12 L 10,12 Z" fill="#ef4444" stroke="#1d1105" strokeWidth="3" />
          {/* Golden Fries sticking out */}
          <rect x="13" y="-5" width="4" height="18" fill="#fbbf24" stroke="#1d1105" strokeWidth="2" />
          <rect x="19" y="-9" width="4" height="22" fill="#fbbf24" stroke="#1d1105" strokeWidth="2" />
          <rect x="25" y="-3" width="4" height="16" fill="#fbbf24" stroke="#1d1105" strokeWidth="2" />
          <rect x="7" y="0" width="4" height="13" fill="#fbbf24" stroke="#1d1105" strokeWidth="2" rotate="-15" />
          <rect x="31" y="-3" width="4" height="15" fill="#fbbf24" stroke="#1d1105" strokeWidth="2" rotate="15" />
        </g>

        {/* Floating Bubble with Illusion Weight Scale symbol */}
        <g transform="translate(325, 45)" className="animate-pulse">
          <circle cx="15" cy="15" r="28" fill="#e0f2fe" opacity="0.8" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 2" />
          {/* Little weight indicator */}
          <rect x="3" y="10" width="24" height="12" fill="#ffffff" stroke="#1d1105" strokeWidth="2" rx="2" />
          <text x="15" y="19" fill="#0284c7" fontSize="7" fontFamily="monospace" fontWeight="black" textAnchor="middle">-1.5kg</text>
          {/* Water droplets floating upwards */}
          <path d="M 12,-10 C 12,-10 16,-4 12,0 C 8,0 8,-4 12,-10 Z" fill="#38bdf8" />
          <path d="M 24,-2 C 24,-2 27,2 24,5 C 21,5 21,2 24,-2 Z" fill="#38bdf8" />
        </g>

        {/* Warning label banner */}
        <rect x="10" y="80" width="75" height="18" fill="#fffbeb" stroke="#b45309" strokeWidth="1.5" rx="3" rotate="-5" />
        <text x="47" y="92" fill="#b45309" fontSize="7" fontFamily="sans-serif" fontWeight="black" textAnchor="middle">WATER LOSS! 💧</text>

        {/* Title Bar */}
        <rect x="110" y="8" width="180" height="18" fill="#18181b" stroke="#1d1105" strokeWidth="2.5" rx="4" />
        <text x="200" y="21" fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle" letterSpacing="1">
          ✦ SWEET TREATS ILLUSION ✦
        </text>
      </svg>
    );
  }

  // Scenario 4: Hygiene protection timer (Standard 2-4 hour replace alert)
  if (scenarioId === 'r2s1') {
    return (
      <svg viewBox="0 0 400 200" className="w-full h-full">
        {/* Soft magical background */}
        <rect width="400" height="200" fill="#f0fdf4" />
        
        {/* Floating green sparkles / grid patterns */}
        <circle cx="80" cy="50" r="30" fill="#dcfce7" opacity="0.6" />
        <circle cx="310" cy="150" r="40" fill="#dcfce7" opacity="0.6" />

        {/* Giant Retro Double-Bell Clock */}
        <g transform="translate(200, 95)" className="animate-pulse" style={{ animationDuration: '3.5s' }}>
          {/* Double bells */}
          <circle cx="-32" cy="-35" r="16" fill="#f43f5e" stroke="#1d1105" strokeWidth="3" />
          <rect x="-32" y="-23" width="10" height="8" fill="#1d1105" rotate="-30" />
          
          <circle cx="32" cy="-35" r="16" fill="#f43f5e" stroke="#1d1105" strokeWidth="3" />
          <rect x="22" y="-23" width="10" height="8" fill="#1d1105" rotate="30" />
          
          {/* Top handle and hammer */}
          <path d="M -15,-48 L 15,-48" stroke="#1d1105" strokeWidth="4" strokeLinecap="round" />
          <circle cx="0" cy="-48" r="4" fill="#1d1105" />

          {/* Clock Legs */}
          <line x1="-25" y1="42" x2="-38" y2="55" stroke="#1d1105" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="25" y1="42" x2="38" y2="55" stroke="#1d1105" strokeWidth="5.5" strokeLinecap="round" />

          {/* Clock Outer Body */}
          <circle cx="0" cy="6" r="46" fill="#f43f5e" stroke="#1d1105" strokeWidth="4" />
          <circle cx="0" cy="6" r="38" fill="#ffffff" stroke="#1d1105" strokeWidth="3.5" />

          {/* Clock face ticks and hands (Teatime 3 o'clock) */}
          <circle cx="0" cy="-26" r="1.5" fill="#1d1105" /> {/* 12 */}
          <circle cx="26" cy="6" r="1.5" fill="#1d1105" /> {/* 3 */}
          <circle cx="0" cy="32" r="1.5" fill="#1d1105" /> {/* 6 */}
          <circle cx="-26" cy="6" r="1.5" fill="#1d1105" /> {/* 9 */}
          {/* Hands */}
          <line x1="0" y1="6" x2="0" y2="-16" stroke="#1d1105" strokeWidth="3" strokeLinecap="round" /> {/* Hour */}
          <line x1="0" y1="6" x2="20" y2="6" stroke="#1d1105" strokeWidth="2.5" strokeLinecap="round" /> {/* Minute */}
          <circle cx="0" cy="6" r="3.5" fill="#1d1105" />

          {/* Text inside Clock */}
          <rect x="-24" y="15" width="48" height="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="1" rx="2" />
          <text x="0" y="24" fill="#047857" fontSize="7" fontFamily="monospace" fontWeight="black" textAnchor="middle">2-4 H</text>
        </g>

        {/* Left Sparkling Sanitary Pad with angel wings */}
        <g transform="translate(75, 90)" className="animate-bounce" style={{ animationDuration: '2.8s' }}>
          {/* Wings */}
          <path d="M-15,3 C-25,-8 -25,12 -15,5" fill="#e0f2fe" stroke="#1d1105" strokeWidth="2" />
          <path d="M15,3 C25,-8 25,12 15,5" fill="#e0f2fe" stroke="#1d1105" strokeWidth="2" />
          {/* Core pad */}
          <rect x="-10" y="-22" width="20" height="44" fill="#ffffff" stroke="#1e1b4b" strokeWidth="3.5" rx="10" />
          <line x1="-5" y1="-12" x2="-5" y2="12" stroke="#e0e7ff" strokeWidth="2" strokeDasharray="2 2" />
          <line x1="5" y1="-12" x2="5" y2="12" stroke="#e0e7ff" strokeWidth="2" strokeDasharray="2 2" />
          <circle cx="0" cy="0" r="3.5" fill="#10b981" />
        </g>

        {/* Right Floating absorbent tampon */}
        <g transform="translate(320, 80)" className="animate-bounce" style={{ animationDuration: '3.2s', animationDelay: '0.5s' }}>
          {/* Wings */}
          <path d="M-14,-2 C-21,-10 -21,6 -14,0" fill="#e0f2fe" stroke="#1d1105" strokeWidth="1.8" />
          <path d="M14,-2 C21,-10 21,6 14,0" fill="#e0f2fe" stroke="#1d1105" strokeWidth="1.8" />
          <rect x="-8" y="-18" width="16" height="34" fill="#ffffff" stroke="#1d1105" strokeWidth="2.5" rx="8" />
          {/* Blue string */}
          <path d="M 0,16 Q -5,28 3,36" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="0" cy="-6" r="3" fill="#60a5fa" className="animate-pulse" />
        </g>

        {/* Shiny stars */}
        <polygon points="35,35 37,39 42,40 37,41 35,45 33,41 28,40 33,39" fill="#10b981" opacity="0.8" className="animate-pulse" />
        <polygon points="135,160 137,163 141,164 137,165 135,168 133,165 129,164 133,163" fill="#10b981" opacity="0.8" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
        <polygon points="275,30 277,33 281,34 277,35 275,38 273,35 269,34 273,33" fill="#10b981" opacity="0.8" className="animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Title Bar */}
        <rect x="110" y="8" width="180" height="18" fill="#18181b" stroke="#1d1105" strokeWidth="2.5" rx="4" />
        <text x="200" y="21" fill="#10b981" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle" letterSpacing="1">
          ✦ PROTECTION CYCLER ✦
        </text>
      </svg>
    );
  }

  // Scenario 5: Swimming pool dive - Sports and aquatic safety (menstrual cup & tampons)
  if (scenarioId === 'r2s2') {
    return (
      <svg viewBox="0 0 400 200" className="w-full h-full">
        {/* Sunny blue swimming pool background */}
        <rect width="400" height="200" fill="#bae6fd" />
        
        {/* Pool wall Tiles */}
        <rect x="0" y="0" width="400" height="35" fill="#f0fdfa" stroke="#1d1105" strokeWidth="2" />
        <line x1="40" y1="0" x2="40" y2="35" stroke="#ccfbf1" strokeWidth="1.5" />
        <line x1="80" y1="0" x2="80" y2="35" stroke="#ccfbf1" strokeWidth="1.5" />
        <line x1="120" y1="0" x2="120" y2="35" stroke="#ccfbf1" strokeWidth="1.5" />
        <line x1="160" y1="0" x2="160" y2="35" stroke="#ccfbf1" strokeWidth="1.5" />
        <line x1="200" y1="0" x2="200" y2="35" stroke="#ccfbf1" strokeWidth="1.5" />
        <line x1="240" y1="0" x2="240" y2="35" stroke="#ccfbf1" strokeWidth="1.5" />
        <line x1="280" y1="0" x2="280" y2="35" stroke="#ccfbf1" strokeWidth="1.5" />
        <line x1="320" y1="0" x2="320" y2="35" stroke="#ccfbf1" strokeWidth="1.5" />
        <line x1="360" y1="0" x2="360" y2="35" stroke="#ccfbf1" strokeWidth="1.5" />
        
        {/* Water Level Ripples */}
        <path d="M 0,35 Q 50,25 100,35 T 200,35 T 300,35 T 400,35" fill="#38bdf8" stroke="#1d1105" strokeWidth="3.5" />
        <path d="M 0,43 Q 80,35 160,43 T 320,43 T 400,43" fill="none" stroke="#e0f2fe" strokeWidth="2.5" opacity="0.6" strokeDasharray="12 6" />

        {/* Underwater ocean depth shadows */}
        <rect x="0" y="90" width="400" height="110" fill="#0284c7" opacity="0.3" />

        {/* Min swimming horizontally with cute visual goggles */}
        <g transform="translate(110, 75)" className="animate-bounce" style={{ animationDuration: '3.8s' }}>
          {/* Arm L */}
          <path d="M 45,15 Q 60,0 75,10" fill="none" stroke="#fcba03" strokeWidth="7" strokeLinecap="round" />
          {/* Leg L */}
          <path d="M -12,25 Q -32,32 -38,20" fill="none" stroke="#fcba03" strokeWidth="7" strokeLinecap="round" />
          
          {/* Body swimsuit */}
          <ellipse cx="15" cy="20" rx="28" ry="14" fill="#fb7185" stroke="#1d1105" strokeWidth="3" />
          <rect x="0" y="10" width="16" height="20" fill="#f43f5e" />

          {/* Head & Hair */}
          <circle cx="45" cy="15" r="11" fill="#fcba03" stroke="#1d1105" strokeWidth="2.5" />
          <path d="M 37,10 C 35,0 55,0 53,10 Z" fill="#1e1b4b" stroke="#1d1105" strokeWidth="2.5" />
          {/* Swimming goggles */}
          <rect x="44" y="9" width="12" height="7" fill="#67e8f9" stroke="#1d1105" strokeWidth="1.5" rx="2" />
          <line x1="41" y1="12" x2="45" y2="12" stroke="#1d1105" strokeWidth="2" />

          {/* Bubbles behind swimmer */}
          <circle cx="-15" cy="18" r="3" fill="#ffffff" opacity="0.7" className="animate-ping" />
          <circle cx="-25" cy="30" r="2" fill="#ffffff" opacity="0.8" />
        </g>

        {/* Cute Yellow Rubber Ducky floating in pool */}
        <g transform="translate(320, 32)" className="animate-bounce" style={{ animationDuration: '2.9s' }}>
          {/* Duck body */}
          <ellipse cx="14" cy="14" rx="14" ry="10" fill="#fbbf24" stroke="#1d1105" strokeWidth="2.5" />
          <circle cx="21" cy="5" r="7" fill="#fbbf24" stroke="#1d1105" strokeWidth="2.5" />
          {/* Beak */}
          <polygon points="26,4 32,6 26,8" fill="#f97316" stroke="#1d1105" strokeWidth="1.5" />
          <circle cx="19" cy="3" r="1" fill="#1d1105" />
          {/* Wing */}
          <path d="M 7,14 C 7,10 14,10 14,14 Z" fill="#ea580c" />
        </g>

        {/* Bubble displaying high-tech aquatic menstrual gear */}
        <g transform="translate(45, 115)">
          <circle cx="20" cy="20" r="28" fill="#f0fdfa" stroke="#0d9488" strokeWidth="3.5" />
          {/* Menstrual cup */}
          <path d="M 12,12 C 12,25 28,25 28,12 Z" fill="#fda4af" stroke="#hd1105" strokeWidth="2.5" />
          <rect x="18" y="23" width="4" height="6" fill="#fb7185" rx="1" />
          {/* Tampon */}
          <rect x="12" y="8" width="5" height="14" fill="#ffffff" stroke="#1d1105" strokeWidth="1.5" rx="2.5" />
          <path d="M 14.5,22 L 14.5,28" stroke="#3b82f6" strokeWidth="1.5" />
        </g>

        {/* Title Bar */}
        <rect x="110" y="8" width="180" height="18" fill="#18181b" stroke="#1d1105" strokeWidth="2.5" rx="4" />
        <text x="200" y="21" fill="#38bdf8" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle" letterSpacing="1">
          ✦ AQUATIC FREEDOM SHIELD ✦
        </text>
      </svg>
    );
  }

  // Scenario 6: High danger red leakage - wash temperature (cold laundry basin with icy sparkler vs hot steam)
  if (scenarioId === 'r2s3') {
    return (
      <svg viewBox="0 0 400 200" className="w-full h-full">
        {/* Bathroom tiles layout */}
        <rect width="400" height="200" fill="#eff6ff" />
        
        {/* Tile grids */}
        <line x1="0" y1="50" x2="400" y2="50" stroke="#dbeafe" strokeWidth="2" />
        <line x1="0" y1="100" x2="400" y2="100" stroke="#dbeafe" strokeWidth="2" />
        <line x1="0" y1="150" x2="400" y2="150" stroke="#dbeafe" strokeWidth="2" />
        <line x1="100" y1="0" x2="100" y2="200" stroke="#dbeafe" strokeWidth="2" />
        <line x1="200" y1="0" x2="200" y2="200" stroke="#dbeafe" strokeWidth="2" />
        <line x1="300" y1="0" x2="300" y2="200" stroke="#dbeafe" strokeWidth="2" />

        {/* Laundry Washing Tub */}
        <g transform="translate(200, 115)">
          {/* Basin body */}
          <ellipse cx="0" cy="20" rx="90" ry="32" fill="#93c5fd" stroke="#1d1105" strokeWidth="4" />
          
          {/* Deep clean water inside */}
          <ellipse cx="0" cy="10" rx="82" ry="24" fill="#3b82f6" stroke="#1d1105" strokeWidth="2.5" />

          {/* Clothes sinking in the basin (white skirt with tiny fading red dots) */}
          <g className="animate-bounce" style={{ animationDuration: '3s' }}>
            <path d="M -30,-5 L 30,-5 L 22,-25 L -22,-25 Z" fill="#ffffff" stroke="#1d1105" strokeWidth="3" rx="2" />
            <rect x="-8" y="-23" width="16" height="4" fill="#fb7185" /> {/* pink collar band */}
            
            {/* Swirling fading red spot */}
            <circle cx="5" cy="-14" r="5.5" fill="#ef4444" opacity="0.6" />
            <circle cx="5" cy="-14" r="2" fill="#ffffff" />
          </g>

          {/* Sparkly cold-action wash waves */}
          <path d="M -75,8 Q -20,-10 35,8" fill="none" stroke="#60a5fa" strokeWidth="4" strokeLinecap="round" className="animate-pulse" />
          <path d="M -50,16 Q 10,2 60,14" fill="none" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" className="animate-pulse" style={{ animationDelay: '0.5s' }} />

          {/* Bubbles on water surface */}
          <circle cx="-55" cy="5" r="4" fill="#ffffff" opacity="0.9" />
          <circle cx="-48" cy="11" r="2.5" fill="#ffffff" opacity="0.9" />
          <circle cx="45" cy="3" r="5" fill="#ffffff" opacity="0.8" />
          <circle cx="53" cy="7" r="3" fill="#ffffff" opacity="0.8" />
        </g>

        {/* Comparison Displays */}
        {/* Left display: HOT WATER = BAD (coagulating) */}
        <g transform="translate(45, 75)">
          <rect x="0" y="-12" width="62" height="36" fill="#fef2f2" stroke="#ef4444" strokeWidth="2.5" rx="4" />
          <text x="31" y="2" fill="#b91c1c" fontSize="8" fontFamily="sans-serif" fontWeight="black" textAnchor="middle">HOT WATER</text>
          <text x="31" y="14" fill="#b91c1c" fontSize="10" fontFamily="sans-serif" fontWeight="black" textAnchor="middle">COAGULATE ❌</text>
          {/* Steam warning */}
          <path d="M 12,-26 Q 15,-20 12,-14" fill="none" stroke="#ef4444" strokeWidth="2" />
          <path d="M 50,-26 Q 53,-20 50,-14" fill="none" stroke="#ef4444" strokeWidth="2" />
        </g>

        {/* Right display: COLD WATER = YES (clears perfectly) */}
        <g transform="translate(290, 75)" className="animate-pulse">
          <rect x="0" y="-12" width="62" height="36" fill="#f0fdfa" stroke="#10b981" strokeWidth="2.5" rx="4" />
          <text x="31" y="2" fill="#047857" fontSize="8" fontFamily="sans-serif" fontWeight="black" textAnchor="middle">COLD WATER</text>
          <text x="31" y="14" fill="#047857" fontSize="10" fontFamily="sans-serif" fontWeight="black" textAnchor="middle">PERFECT OK! ✅</text>
          {/* Sparkles */}
          <polygon points="12,-20 14,-17 17,-16 14,-15 12,-12 10,-15 7,-16 10,-17" fill="#10b981" />
          <polygon points="50,-22 52,-19 55,-18 52,-17 50,-14 48,-17 45,-18 48,-19" fill="#10b981" />
        </g>

        {/* Title Bar */}
        <rect x="110" y="8" width="180" height="18" fill="#18181b" stroke="#1d1105" strokeWidth="2.5" rx="4" />
        <text x="200" y="21" fill="#f43f5e" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle" letterSpacing="1">
          ✦ CRITICAL COLD CLEANUP ✦
        </text>
      </svg>
    );
  }

  // Scenario 7 / r1s4: Social media post & critical analysis (cozy bedroom, girl looking at phone, thought bubble with clock, banned exercise and burgers)
  if (scenarioId === 'r1s4') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full text-[#100720]">
        {/* OUTER SKY BLUE CONTAINER BACKDROP FILLING THE WHOLE CARD */}
        <rect width="400" height="300" fill="#b4d3fe" />

        {/* FULL CARD ILLUSTRATION SCREEN CONTAINER */}
        <g transform="translate(0, 0)">
          {/* Outer double border */}
          <rect x="15" y="15" width="370" height="270" rx="10" fill="#f1f5f9" stroke="#1e293b" strokeWidth="4" />
          
          <clipPath id="illustration-clip">
            <rect x="18" y="18" width="364" height="264" rx="8" />
          </clipPath>
          
          <g clipPath="url(#illustration-clip)">
            {/* Background of room wall */}
            <rect x="18" y="18" width="364" height="264" fill="#eedcd0" />
            
            {/* Wooden Floor in perspective */}
            <polygon points="18,130 382,130 382,282 18,282" fill="#d2a379" stroke="#1e293b" strokeWidth="2.5" />
            <line x1="18" y1="160" x2="382" y2="160" stroke="#a26330" strokeWidth="1.5" />
            <line x1="18" y1="195" x2="382" y2="195" stroke="#a26330" strokeWidth="1.5" />
            <line x1="18" y1="235" x2="382" y2="235" stroke="#a26330" strokeWidth="1.5" />
            {/* Perspective board lines */}
            <line x1="180" y1="130" x2="140" y2="282" stroke="#a26330" strokeWidth="1.5" />
            <line x1="250" y1="130" x2="220" y2="282" stroke="#a26330" strokeWidth="1.5" />
            <line x1="320" y1="130" x2="300" y2="282" stroke="#a26330" strokeWidth="1.5" />
            
            {/* Background Desk with Books & Window */}
            {/* Console table */}
            <g transform="translate(195, 45)">
              {/* Back table/shelf */}
              <rect x="0" y="20" width="130" height="60" fill="#ae7c52" stroke="#1e293b" strokeWidth="2" />
              <rect x="5" y="25" width="120" height="50" fill="#8b572a" />
              {/* Legs */}
              <rect x="5" y="80" width="6" height="30" fill="#5c381c" stroke="#1e293b" strokeWidth="2" />
              <rect x="119" y="80" width="6" height="30" fill="#5c381c" stroke="#1e293b" strokeWidth="2" />

              {/* Books standing vertically */}
              <rect x="15" y="-5" width="8" height="25" fill="#f43f5e" stroke="#1e293b" strokeWidth="1.8" />
              <rect x="23" y="-8" width="10" height="28" fill="#10b981" stroke="#1e293b" strokeWidth="1.8" />
              <rect x="33" y="-3" width="9" height="23" fill="#3b82f6" stroke="#1e293b" strokeWidth="1.8" />
            </g>

            {/* Cozy Window Frame */}
            <g transform="translate(330, 20)">
              <rect x="0" y="0" width="40" height="60" fill="#a5f3fc" stroke="#1e293b" strokeWidth="2" />
              <line x1="20" y1="0" x2="20" y2="60" stroke="#1e293b" strokeWidth="1.5" />
              <line x1="0" y1="30" x2="40" y2="30" stroke="#1e293b" strokeWidth="1.5" />
            </g>

            {/* Coffee Table in front of sovereign sofa */}
            <g transform="translate(150, 150)">
              <rect x="0" y="20" width="70" height="35" rx="4" fill="#cca17d" stroke="#1e293b" strokeWidth="2" />
              <rect x="5" y="55" width="6" height="25" fill="#96603a" stroke="#1e293b" strokeWidth="1.5" />
              <rect x="59" y="55" width="6" height="25" fill="#96603a" stroke="#1e293b" strokeWidth="1.5" />

              {/* Stack of books */}
              {/* Red Book (Bottom) */}
              <rect x="15" y="6" width="35" height="8" rx="1.5" fill="#ef4444" stroke="#1e293b" strokeWidth="1.5" />
              <rect x="17" y="11" width="31" height="3" fill="#ffffff" />
              {/* Green Book (Top) */}
              <rect x="18" y="-1" width="28" height="7" rx="1.5" fill="#22c55e" stroke="#1e293b" strokeWidth="1.5" />
              <rect x="19" y="3" width="26" height="3" fill="#ffffff" />
            </g>

            {/* Potted Plant in Background */}
            <g transform="translate(145, 60)">
              {/* Plant Pot */}
              <polygon points="12,24 28,24 25,38 15,38" fill="#c2410c" stroke="#1e293b" strokeWidth="1.8" />
              {/* Large beautiful pixel-art leaves */}
              <circle cx="20" cy="12" r="7" fill="#15803d" stroke="#1e293b" strokeWidth="1.5" />
              <circle cx="12" cy="18" r="6" fill="#16a34a" stroke="#1e293b" strokeWidth="1.5" />
              <circle cx="28" cy="18" r="6" fill="#16a34a" stroke="#1e293b" strokeWidth="1.5" />
            </g>

            {/* Sofa on the bottom right */}
            <g transform="translate(210, 125)">
              {/* Sofa Main Cushion Base */}
              <rect x="10" y="50" width="150" height="40" rx="10" fill="#cdc2aa" stroke="#1e293b" strokeWidth="2.5" />
              <rect x="10" y="45" width="150" height="30" rx="8" fill="#e5dec9" stroke="#1e293b" strokeWidth="2" />
              {/* Backrest cushioning */}
              <rect x="15" y="10" width="140" height="38" rx="8" fill="#e5dec9" stroke="#1e293b" strokeWidth="2" />
              {/* Circular pillows */}
              <circle cx="140" cy="45" r="16" fill="#fb7185" stroke="#1e293b" strokeWidth="1.8" />
              <circle cx="140" cy="45" r="10" fill="#f43f5e" />
            </g>

            {/* UNCERTAIN HUMAN FEMALE SITTING ON SOFA */}
            <g transform="translate(225, 95)">
              {/* Hair (Ponytail style) */}
              <path d="M 30,12 C 18,12 10,25 10,40 C 10,50 18,55 25,55 L 42,55" fill="#4a3728" stroke="#1e293b" strokeWidth="2.5" />
              {/* High ponytail lock going downwards */}
              <path d="M 12,22 C 3,25 -2,40 2,52 C 4,55 8,50 8,45 C 8,35 15,30 20,24" fill="#3a271c" stroke="#1e293b" strokeWidth="2" />
              {/* Hair scrunchie ribbon */}
              <circle cx="14" cy="20" r="4.5" fill="#f472b6" stroke="#1e293b" strokeWidth="1.5" />

              {/* Head Profile facing left with wide shocked eye */}
              <path d="M 28,18 C 36,18 48,22 48,34 C 48,38 46,40 44,42 L 30,42 Z" fill="#ffe4e6" />
              <circle cx="36" cy="30" r="14" fill="#ffe3d1" stroke="#1e293b" strokeWidth="2" />
              {/* Wide open eye of pure shock */}
              <circle cx="28" cy="28" r="5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.8" />
              <circle cx="27" cy="28" r="2.2" fill="#000000" />
              {/* High eyebrows */}
              <path d="M 24,21 Q 28,18 32,21" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
              {/* Shocked open mouth (like 'O') */}
              <circle cx="27" cy="38" r="4" fill="#000000" />
              <ellipse cx="37" cy="34" r="3" ry="1.5" fill="#fca5a5" opacity="0.8" /> {/* blush */}

              {/* Her Lavender T-shirt body */}
              <path d="M 25,44 C 20,44 14,48 14,56 L 14,80 L 46,80 L 46,55 Z" fill="#c7d2fe" stroke="#1e293b" strokeWidth="2.2" />
              <rect x="23" y="48" width="14" height="32" fill="#a5b4fc" />

              {/* Legs */}
              <rect x="14" y="80" width="14" height="25" rx="3" fill="#8c6c57" stroke="#1e293b" strokeWidth="2" />
              <rect x="28" y="80" width="14" height="25" rx="3" fill="#8c6c57" stroke="#1e293b" strokeWidth="2" />

              {/* Her Hands holding her smartphone */}
              <g transform="translate(2, 48)">
                <path d="M 16,10 L 4,14 L 4,22" fill="none" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
                <path d="M 16,10 L 4,14 L 4,22" fill="none" stroke="#ffe3d1" strokeWidth="2" strokeLinecap="round" />
                {/* Her cozy glowing smartphone */}
                <rect x="-4" y="10" width="10" height="18" rx="2" fill="#334155" stroke="#1e293b" strokeWidth="1.8" transform="rotate(-15 -4 10)" />
                <rect x="-2" y="12" width="6" height="14" fill="#a5f3fc" transform="rotate(-15 -4 10)" opacity="0.8" />
              </g>

              {/* Floating question mark representing uncertainty */}
              <g transform="translate(10, -25)">
                <circle cx="10" cy="10" r="11" fill="#facc15" stroke="#1e293b" strokeWidth="2" />
                <text x="10" y="14" fontSize="13" fontFamily="sans-serif" fontWeight="black" fill="#1e293b" textAnchor="middle">?</text>
              </g>
            </g>

            {/* GIANT FOREGROUND SCREEN ON THE LEFT OVERLAP */}
            <g transform="translate(18, 18)">
              {/* Outer screen borders of Phone mockup wrapper */}
              <rect x="0" y="0" width="155" height="255" rx="16" fill="#0f172a" stroke="#1c1917" strokeWidth="4" />
              <rect x="4" y="4" width="147" height="247" rx="12" fill="#f8fafc" />

              <clipPath id="reels-mockup-clip">
                <rect x="4" y="4" width="147" height="247" rx="12" />
              </clipPath>

              <g clipPath="url(#reels-mockup-clip)">
                {/* Phone Header panel of reels app */}
                <rect x="4" y="4" width="147" height="32" fill="#a855f7" />
                {/* Back Arrow button */}
                <path d="M 12,20 L 7,16 L 12,12" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                {/* Triple dots option button */}
                <circle cx="132" cy="16" r="1.8" fill="#ffffff" />
                <circle cx="138" cy="16" r="1.8" fill="#ffffff" />
                <circle cx="144" cy="16" r="1.8" fill="#ffffff" />

                {/* Profile section with Gold Crown and 1M Followers */}
                {/* Profile Avatar circle with magenta border */}
                <circle cx="32" cy="56" r="20" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.8" />
                
                {/* Avatar face inside circle */}
                <g transform="translate(20, 44)">
                  <clipPath id="avatar-clip">
                    <circle cx="12" cy="12" r="10" />
                  </clipPath>
                  <g clipPath="url(#avatar-clip)">
                    <rect x="0" y="0" width="24" height="24" fill="#fbcfe8" />
                    <circle cx="12" cy="10" r="7" fill="#ffd1b3" />
                    <path d="M 0,22 C 3,14 21,14 24,22 Z" fill="#7e22ce" />
                    <rect x="3" y="2" width="18" height="12" rx="3" fill="#6b21a8" /> {/* Hair */}
                  </g>
                </g>
                {/* Gold Crown above avatar */}
                <polygon points="26,38 32,32 38,38 35,42 29,42" fill="#facc15" stroke="#1e293b" strokeWidth="1.2" />

                {/* Title info beside avatar */}
                <text x="58" y="49" fontSize="6.5" fontFamily="monospace" fontWeight="heavy" fill="#1e293b">FOLLOWERS</text>
                <text x="58" y="62" fontSize="13" fontFamily="monospace" fontWeight="black" fill="#1e293b">1M+</text>
                
                {/* Subscribe status bar pill */}
                <rect x="58" y="66" width="46" height="10" rx="3.5" fill="#38bdf8" />
                <text x="81" y="73" fontSize="5.5" fontFamily="monospace" fontWeight="bold" fill="#ffffff" textAnchor="middle">★ JOIN</text>

                {/* THE REELS MAIN SCREEN (Center of Phone Layout) */}
                <g transform="translate(12, 85)">
                  {/* Lavender/Green gradient retro speaker window resembling Reels container */}
                  <rect x="0" y="0" width="131" height="85" rx="6" fill="#1e293b" stroke="#1e293b" strokeWidth="2" />
                  <rect x="2" y="2" width="127" height="81" rx="4" fill="#6ee7b7" />

                  {/* Mic icon inside stream */}
                  <g transform="translate(6, 6)">
                    <rect x="0" y="0" width="8" height="12" rx="2" fill="#1e293b" />
                    <path d="M -2,6 C -2,12 10,12 10,6" fill="none" stroke="#1e293b" strokeWidth="1.5" />
                    <line x1="4" y1="11" x2="4" y2="15" stroke="#1e293b" strokeWidth="1.5" />
                  </g>

                  {/* CONFIDENT GORGEOUS INFLUENCER REELS */}
                  <g transform="translate(30, 10)">
                    {/* Hair highlights */}
                    <path d="M 12,78 C 0,55 0,18 28,8 C 55,18 55,55 43,78 Z" fill="#582f0e" stroke="#1e293b" strokeWidth="2" />
                    
                    {/* Face */}
                    <circle cx="28" cy="30" r="14" fill="#ffd1b3" stroke="#1e293b" strokeWidth="2" />

                    {/* Happy assertive confident eyes */}
                    <ellipse cx="21" cy="27" r="2" ry="3" fill="#000000" />
                    <circle cx="20" cy="25.5" r="0.8" fill="#ffffff" />
                    <ellipse cx="35" cy="27" r="2" ry="3" fill="#000000" />
                    <circle cx="34" cy="25.5" r="0.8" fill="#ffffff" />
                    <path d="M 17,21 Q 21,18 25,21" stroke="#000000" strokeWidth="1.5" fill="none" />
                    <path d="M 31,21 Q 35,18 39,21" stroke="#000000" strokeWidth="1.5" fill="none" />

                    {/* Happy smile showing confidence */}
                    <ellipse cx="28" cy="37" r="4" ry="2.5" fill="#be185d" />
                    <rect x="25" y="35" width="6" height="1.5" fill="#ffffff" />
                    
                    {/* Cheek blush */}
                    <circle cx="16" cy="33" r="2" fill="#fca5a5" />
                    <circle cx="40" cy="33" r="2" fill="#fca5a5" />

                    {/* Glamorous Tank Top with mic */}
                    <path d="M 14,44 Q 28,40 42,44 L 38,76 H 18 Z" fill="#7e22ce" stroke="#1e293b" strokeWidth="2" />
                    
                    {/* Handheld Microphone */}
                    <g transform="translate(42, 35)">
                      <rect x="-4" y="5" width="4" height="16" fill="#334155" stroke="#1e293b" strokeWidth="1.2" transform="rotate(-15)" />
                      <circle cx="-4" cy="5" r="3.5" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.2" />
                    </g>
                  </g>

                  {/* Reels dialogue box icon floating */}
                  <g transform="translate(95, 10)">
                    <rect x="0" y="0" width="22" height="16" rx="4" fill="#ffffff" stroke="#1e293b" strokeWidth="1.8" />
                    <line x1="4" y1="5" x2="18" y2="5" stroke="#1e293b" strokeWidth="1.5" />
                    <line x1="4" y1="10" x2="14" y2="10" stroke="#1e293b" strokeWidth="1.5" />
                    <polygon points="12,15 16,20 17,15" fill="#ffffff" stroke="#1e293b" strokeWidth="1.8" />
                    <polygon points="11,14 17,14 16,16" fill="#ffffff" /> {/* transparent line-fix overlay */}
                  </g>

                  {/* Progress slide indicator at player frame bottom */}
                  <rect x="4" y="73" width="123" height="6" rx="3" fill="#1e293b" opacity="0.4" />
                  <rect x="4" y="73" width="70" height="6" rx="3" fill="#eff6ff" />
                  <circle cx="74" cy="76" r="3.5" fill="#db2777" stroke="#ffffff" strokeWidth="1.2" />
                </g>

                {/* BOTTOM SOCIAL PANEL WITH REACTIONS & BIG #CycleSyncing HASHTAG */}
                {/* Big hashtag banner */}
                <g transform="translate(12, 175)">
                  <text x="0" y="10" fontSize="9" fontFamily="sans-serif" fontWeight="black" fill="#db2777">✨ #CycleSyncing</text>
                  <text x="0" y="18" fontSize="6.2" fontFamily="sans-serif" fontWeight="bold" fill="#475569">順應生理期的瘦身計畫！</text>
                </g>

                {/* Reactions like count and Share Row */}
                <g transform="translate(12, 203)">
                  {/* Red Heart */}
                  <path d="M 4,6 Q 0,2 4,0 Q 8,2 4,6 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="1" transform="scale(1.4)" />
                  <text x="14" y="7.5" fontSize="7" fontFamily="monospace" fontWeight="black" fill="#1e293b">50K+</text>
                  
                  {/* Share button */}
                  <g transform="translate(56, -1)">
                    <path d="M 0,4 L 6,0 L 6,3 L 12,3 L 12,5 L 6,5 L 6,8 Z" fill="#0ea5e9" stroke="#1e293b" strokeWidth="1" />
                    <text x="15" y="8" fontSize="7" fontFamily="monospace" fontWeight="black" fill="#1e293b">SHARE</text>
                  </g>
                </g>

                {/* User reviews/emojis at the very bottom */}
                <g transform="translate(12, 222)">
                  {/* User avatar mockup */}
                  <circle cx="8" cy="6" r="6" fill="#0ea5e9" stroke="#1e293b" strokeWidth="1" />
                  <circle cx="21" cy="6" r="6" fill="#ffedd5" stroke="#1e293b" strokeWidth="1" />
                  <circle cx="34" cy="6" r="6" fill="#fbcfe8" stroke="#1e293b" strokeWidth="1" />

                  {/* Likes emojis */}
                  <text x="48" y="10" fontSize="8">👍</text>
                  <text x="58" y="10" fontSize="8">😍</text>
                  <text x="68" y="10" fontSize="8">🔥</text>
                </g>

                {/* Hand pointing, coming up from bottom-right of the screen mockup */}
                <g transform="translate(100, 182)">
                  {/* Thumb / pointer finger reaching */}
                  <path d="M 12,65 Q 16,35 18,22 Q 19,15 23,15 Q 26,17 26,22 L 24,65 Z" fill="#fbcfe8" stroke="#1e293b" strokeWidth="1.8" />
                  <path d="M 12,65 Q 16,35 18,22 Q 19,15 23,15 Q 26,17 26,22 L 24,65 Z" fill="#ffeedd" />

                  {/* Hand back shape */}
                  <path d="M 8,65 Q 18,48 24,40 C 35,42 42,50 44,65 Z" fill="#ffedd5" stroke="#1e293b" strokeWidth="1.8" />
                  
                  {/* Beautiful Nails red pixel coat */}
                  <ellipse cx="22" cy="18" r="2" ry="3.2" fill="#ef4444" stroke="#1e293b" strokeWidth="0.8" />
                </g>
              </g>
            </g>
          </g>
        </g>
      </svg>
    );
  }

  // Fallback
  return (
    <svg viewBox="0 0 400 200" className="w-full h-full">
      <rect width="400" height="200" fill="#1e1b4b" />
      <circle cx="200" cy="100" r="30" fill="none" stroke="#00ff66" strokeWidth="1.5" className="animate-pulse" />
      <text x="200" y="104" fill="#00ff66" fontSize="11" fontFamily="monospace" textAnchor="middle">TRANSMITTING SECURE DATA</text>
    </svg>
  );
};

const StoryScreen = ({ scenario, onNext }: { scenario: StoryScenario, onNext: (choice: any) => void, key?: string }) => {
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);

  const currentChoice = scenario.choices.find((c: any) => c.id === selectedChoice);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="max-w-3xl mx-auto flex flex-col space-y-0 rounded-[2.5rem] overflow-hidden border-4 border-slate-950 shadow-[10px_10px_0px_#070612] bg-[#0c081e]"
    >
      {/* Upper Atmospheric Retro Space TV-Monitor Screen wrapper */}
      <div className="relative bg-gradient-to-b from-[#0b0416] via-[#110e25] to-[#040209] py-10 px-6 sm:px-12 flex flex-col items-center justify-center overflow-hidden border-b-4 border-slate-950 gap-6">
        
        {/* Sky stars constellation background */}
        <div className="absolute inset-x-0 top-0 h-full pointer-events-none opacity-30 bg-[radial-gradient(ellipse_at_top,rgba(255,0,160,0.15),transparent)]" />
        
        {/* Shiny glowing crescent moon in the sky like Screenshot 1 */}
        <div className="absolute top-6 right-10 flex flex-col items-center">
          <div className="w-10 h-10 rounded-full border-l-[5px] border-yellow-300 bg-transparent shadow-[inset_-3px_3px_0px_rgba(253,224,71,0.15)] rotate-[-25deg] animate-pulse" />
          <span className="text-[7px] font-mono text-[#00f0ff] uppercase tracking-widest mt-1 opacity-65">Zeta-9</span>
        </div>
        
        {/* Tiny twinkling stars */}
        <div className="absolute top-8 left-16 text-yellow-200 opacity-40 animate-pulse text-[10px]">★</div>
        <div className="absolute top-20 left-28 text-cyan-200 opacity-60 animate-ping text-[8px]" style={{ animationDuration: '3s' }}>✦</div>
        <div className="absolute bottom-12 right-20 text-yellow-300 opacity-50 animate-pulse text-[9px]">★</div>

        {/* Console indicator overlay */}
        <div className="bg-[#12102e]/85 border-2 border-[#00f0ff]/50 px-4 py-1.5 rounded-full flex items-center justify-center gap-2 text-[9px] font-mono font-bold tracking-widest text-[#00ff66]">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          🛰️ ACTIVE SENSORY TRANSMISSION / ID: {scenario.id.toUpperCase()}
        </div>

        {/* Dynamic TV Screen displaying representational graphics */}
        <div className="w-full max-w-sm sm:max-w-md bg-[#09101c] border-[4px] border-[#ff00a0] rounded-2xl p-4 flex flex-col items-center justify-center aspect-[2/1] shadow-[inset_0px_0px_16px_#00ff66,4px_4px_0px_#ff00a0/50] relative overflow-hidden group">
          {/* Retro scanning scanline overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(0,255,102,0.12)_50%,transparent_50%)] bg-[size:100%_4px]" />
          
          <ScenarioIllustration scenarioId={scenario.id} />
        </div>
      </div>

      {/* Torn wavy SVG divider separating cosmic sky from parchment journal */}
      <div className="w-full overflow-hidden bg-[#0c081e] select-none pointer-events-none -mt-[2px]">
        <svg className="w-full h-8 block text-[#fdfce9] fill-current" viewBox="0 0 1440 74" preserveAspectRatio="none">
          <path d="M0,32 C240,78 480,78 720,32 C960,-14 1200,-14 1440,32 L1440,74 L0,74 Z" stroke="#100c22" strokeWidth="2"></path>
        </svg>
      </div>

      {/* Parchment creamy diary note below */}
      <div className="bg-[#fdfce9] p-8 sm:p-12 text-[#100720] flex flex-col gap-8 rounded-b-[2.2rem]">
        
        {/* Narrative entry log in ink-diary typography */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b-2 border-[#12102e]/10 pb-2">
            <span className="font-display font-black text-xs uppercase tracking-widest text-[#ff00a0] bg-[#ff00a0]/10 px-2.5 py-1 rounded">
              DECIPHER LOG
            </span>
            <span className="font-mono text-xs text-slate-500 font-bold">
              STAR TRACKER v1.02
            </span>
          </div>
          
          <div className="font-serif text-base sm:text-[17px] leading-relaxed text-[#1e1533] space-y-3 font-bold">
            {scenario.narrative.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="brightness-90 select-none">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Choices container inside the parchment docket */}
        <div className="space-y-4">
          <h4 className="text-xs font-display text-[#ff00a0] font-black uppercase tracking-widest flex items-center gap-2 select-none">
            <span className="w-2 h-2 rounded-full bg-[#ff00a0] animate-pulse" />
            [ 請選擇最科學且溫柔的解答 ]
          </h4>
          
          <div className="space-y-4">
            {scenario.choices.map((choice: any) => {
              const isSelected = selectedChoice === choice.id;
              return (
                <button
                  key={choice.id}
                  onClick={() => setSelectedChoice(choice.id)}
                  disabled={!!selectedChoice}
                  className={`w-full text-left p-5 rounded-2xl border-[3px] transition-all duration-300 relative overflow-hidden group select-none ${
                    isSelected 
                      ? 'border-[#00ff66] bg-[#00ff66]/15 text-[#0a4d1d] shadow-[4px_4px_0px_#00ff66]' 
                      : selectedChoice
                        ? 'border-slate-300/60 bg-white/40 text-slate-400 cursor-not-allowed'
                        : 'border-[#1a1135] bg-white text-slate-900 shadow-[4px_4px_0px_#1a1135] hover:bg-[#ff00a0]/5 hover:border-[#ff00a0] hover:shadow-[4px_4px_0px_#ff00a0] hover:-translate-y-0.5'
                  }`}
                >
                  <p className="text-[15px] sm:text-[16px] font-medium leading-relaxed font-sans">
                    {isSelected ? '■ ' : '▢ '} {choice.text}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback Transmission report shown immediately below upon selection */}
        <AnimatePresence mode="wait">
          {selectedChoice && currentChoice && (
            <motion.div 
              key="feedback"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="border-3 border-[#100720] bg-white p-6 sm:p-8 rounded-[1.8rem] shadow-[6px_6px_0px_#100720] mt-4 space-y-5"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b-2 border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#ff00a0]/10 text-[#ff00a0] rounded-xl border-2 border-[#ff00a0]">
                    💡
                  </div>
                  <div>
                    <h4 className="text-[15px] font-sans font-black text-slate-900 uppercase">阿法的分析反饋報告</h4>
                    <p className="text-[9px] font-mono uppercase tracking-wider text-slate-400 font-bold">Zeta Satellite Feedback Complete</p>
                  </div>
                </div>
                
                <span className={`text-xs font-mono font-black py-1 px-3 rounded ${currentChoice.isCorrect ? 'bg-emerald-100 text-emerald-800 border-2 border-emerald-400' : 'bg-rose-100 text-rose-800 border-2 border-rose-400'}`}>
                  {currentChoice.isCorrect ? 'SUCCESS 正確答案' : 'DECODED REFERENCE'}
                </span>
              </div>
              
              <div className="text-stone-800 font-serif leading-relaxed text-[15px] sm:text-base space-y-3 font-bold">
                {currentChoice.feedback.split('\n\n').map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>

              {/* Princess's unique philosophical healing advice box */}
              <div className="bg-[#fffbeb] border-2 border-dashed border-[#d97706]/40 p-3.5 rounded-xl text-stone-700 italic font-serif text-[14px] leading-relaxed">
                <span className="font-sans font-bold text-[#b45309] block not-italic mb-0.5 text-xs">👑 珍珠精靈公主的溫柔呢喃：</span>
                {scenario.princessAdvice}
              </div>

              <button 
                onClick={() => onNext(currentChoice)}
                className="w-full py-4 text-center pixel-btn-green text-base font-bold shadow-[4px_4px_0px_#100720] hover:shadow-[2px_2px_0px_#100720]"
              >
                確認筆記，前往下一關卡 ➔
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [state, setState] = useState<AppState>('LANDING');
  const [playerName, setPlayerName] = useState<string>('');
  const [playerAge, setPlayerAge] = useState<string>('');
  const [correctCount1, setCorrectCount1] = useState<number>(0);
  const [correctCount2, setCorrectCount2] = useState<number>(0);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [r1Scores, setR1Scores] = useState<PlayerScore>({ knowledge: 0, hormones: 0, hygiene: 0, products: 0, scenario: 0 });
  const [r2Scores, setR2Scores] = useState<PlayerScore>({ knowledge: 0, hormones: 0, hygiene: 0, products: 0, scenario: 0 });
  const [allResults, setAllResults] = useState<PearlResult[]>([]);
  const [isLoadingResults, setIsLoadingResults] = useState(false);
  const [hostSearch, setHostSearch] = useState<string>('');
  const [selectedResult, setSelectedResult] = useState<PearlResult | null>(null);
  const [hostSortKey, setHostSortKey] = useState<'correctCount1' | 'correctCount2' | 'improvement' | 'createdAt'>('createdAt');
  const [hostSortOrder, setHostSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showHostAuthModal, setShowHostAuthModal] = useState(false);
  const [hostPassword, setHostPassword] = useState('');
  const [hostPasswordError, setHostPasswordError] = useState('');
  
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [state]);

  // Fetch results for host dashboard
  useEffect(() => {
    if (state === 'HOST_DASHBOARD') {
      loadResults();
    }
  }, [state]);

  const loadResults = async () => {
    setIsLoadingResults(true);
    const data = await getResults();
    setAllResults(data);
    setIsLoadingResults(false);
  };

  const getDistributionData = () => {
    const counts = [0, 0, 0, 0];
    allResults.forEach(r => {
      const val = typeof r.correctCount1 === 'number' ? r.correctCount1 : 0;
      if (val >= 0 && val <= 3) {
        counts[val]++;
      }
    });
    return counts.map((count, index) => ({
      name: `${index} 題`,
      '人數': count
    }));
  };

  const getAverageRadarData = () => {
    return Object.keys(THEME_LABELS).map(key => {
      const total = allResults.reduce((sum, r) => sum + (r.r2Scores[key as keyof PlayerScore] || 0), 0);
      const avg = allResults.length ? Math.round(total / allResults.length) : 0;
      return {
        subject: THEME_LABELS[key as keyof PlayerScore],
        '平均得分': avg
      };
    });
  };

  const formatTimestamp = (createdAt: any) => {
    if (!createdAt) return '星曆未記';
    let date: Date;
    if (createdAt.seconds) {
      date = new Date(createdAt.seconds * 1000);
    } else if (createdAt instanceof Date) {
      date = createdAt;
    } else {
      date = new Date(createdAt);
    }
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  };

  const handleClearRecords = async () => {
    if (confirm('確定要清除所有玩家紀錄嗎？這項操作無法復原。')) {
      await clearAllResults();
      await loadResults();
    }
  };

  const getRadarData = (scores1: PlayerScore, scores2?: PlayerScore): RadarPoint[] => {
    return Object.keys(THEME_LABELS).map(key => ({
      subject: THEME_LABELS[key as keyof PlayerScore],
      A: scores1[key as keyof PlayerScore] || 25, // default to minimum score indicator for visualization
      B: scores2 ? (scores2[key as keyof PlayerScore] || 25) : undefined,
      fullMark: 100
    }));
  };

  const getAdvantageRole = (scores: PlayerScore) => {
    const maxVal = Math.max(...Object.values(scores));
    const maxKey = Object.keys(scores).find(key => scores[key as keyof PlayerScore] === maxVal);
    return ADVANTAGE_ROLES.find(r => r.theme === maxKey) || ADVANTAGE_ROLES[0];
  };

  const handleScenarioAnswer = (choice: any, isRound2: boolean) => {
    const scores = choice.scores || {};
    const updateScores = isRound2 ? setR2Scores : setR1Scores;

    updateScores(prev => {
      const next = { ...prev };
      Object.keys(scores).forEach(key => {
        const k = key as keyof PlayerScore;
        next[k] = (next[k] || 0) + (scores[k] || 0);
      });
      return next;
    });

    if (choice.isCorrect) {
      if (isRound2) {
        setCorrectCount2(prev => prev + 1);
      } else {
        setCorrectCount1(prev => prev + 1);
      }
    }

    const nextIndex = scenarioIndex + 1;
    const scenarios = isRound2 ? ROUND2_SCENARIOS : ROUND1_SCENARIOS;

    if (nextIndex < scenarios.length) {
      setScenarioIndex(nextIndex);
    } else {
      setScenarioIndex(0);
      const nextState = isRound2 ? 'GAME2' : 'GAME1';
      setState(nextState);
    }
  };

  const handleHostAuthSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (hostPassword === 'host123') {
      setShowHostAuthModal(false);
      setScenarioIndex(0);
      setState('HOST_DASHBOARD');
    } else {
      setHostPasswordError('「密碼電波不吻合：連線拒絕，請重新輸入」');
    }
  };

  const nav = (s: AppState) => {
    if (s === 'HOST_DASHBOARD') {
      setHostPassword('');
      setHostPasswordError('');
      setShowHostAuthModal(true);
    } else {
      setScenarioIndex(0);
      setState(s);
    }
  };

  return (
    <div className="min-h-screen bg-[#070612] selection:bg-[#00ff66]/20 relative text-slate-100 font-sans pb-16">
      {/* Cyber Grid Overlay in background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_94%,rgba(0,255,102,0.15)_95%),linear-gradient(90deg,rgba(18,16,16,0)_94%,rgba(0,255,102,0.15)_95%)] bg-[size:32px_32px]" 
        style={{ zIndex: 0 }}
      />
      
      {/* Retro Arcade Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-4 flex justify-between items-center backdrop-blur-md bg-[#0a0915]/80 border-b-4 border-[#00f0ff] shadow-md shadow-[#00f0ff]/10">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setState('LANDING')}>
          <div className="w-10 h-10 rounded-lg bg-[#12102e] border-2 border-[#ff00a0] flex items-center justify-center shadow-[2px_2px_0px_#ff00a0] group-hover:scale-105 transition-all">
            <Radio className="text-[#ff00a0] w-6 h-6 animate-pulse" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-base tracking-wide text-[#00ff66] glowing-text-green">ALIEN TEST</span>
            <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-[#ff00a0] font-bold">Cosmic Period Adventure</span>
          </div>
        </div>
        <div className="flex gap-6">
          <button 
            onClick={() => setState('LANDING')} 
            className="text-[13px] font-display font-bold uppercase text-slate-400 hover:text-[#00ff66] hover:scale-105 transition-all"
          >
            Start
          </button>
          <button 
            onClick={() => nav('HOST_DASHBOARD')} 
            className="text-[13px] font-display font-bold uppercase text-slate-400 hover:text-[#ff00a0] hover:scale-105 transition-all"
          >
            Host_Hub
          </button>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-8 relative z-10">
        <AnimatePresence mode="wait">
          {state === 'LANDING' && (
            <motion.section 
              key="landing" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="flex flex-col items-center justify-center min-h-[90vh] text-center relative overflow-hidden space-y-12 pb-16"
            >
              {/* Star-flickering background decoration */}
              <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                {/* Floating Retro SVGs */}
                <div className="absolute top-[12%] left-[6%] opacity-40 hover:opacity-90 transition-opacity">
                  <GreenOctopusAlien size={90} />
                </div>
                <div className="absolute top-[18%] right-[5%] opacity-35 hover:opacity-90 transition-opacity">
                  <PinkCloudAlien size={80} />
                </div>
                <div className="absolute bottom-[2%] left-[4%] opacity-35 hover:opacity-90 transition-opacity">
                  <HedgehogSpikeAlien size={80} />
                </div>
                <div className="absolute bottom-[10%] right-[6%] opacity-40 hover:opacity-90 transition-opacity">
                  <PixelRocketShip size={100} />
                </div>
                
                {/* Tiny Pixel Stars */}
                {[
                  { x: '10%', y: '35%' }, { x: '88%', y: '45%' },
                  { x: '45%', y: '8%' }, { x: '60%', y: '92%' },
                  { x: '22%', y: '68%' }, { x: '78%', y: '15%' },
                ].map((pos, idx) => (
                  <div 
                    key={idx} 
                    className="absolute text-[#fff300] text-xl animate-flicker"
                    style={{ left: pos.x, top: pos.y, animationDelay: `${idx * 0.4}s` }}
                  >
                    ✦
                  </div>
                ))}
              </div>

              {/* ARCADE MONITOR SCREEN (Top Half of Image) */}
              <div className="relative z-10 w-full max-w-4xl border-[6px] border-[#00ff66] rounded-[2.5rem] bg-[#070612] p-8 md:p-12 shadow-[0_0_35px_rgba(0,255,102,0.25)] overflow-hidden">
                
                {/* Top Header HUD (XP: LEVEL 03 | PLAYER 01) */}
                <div className="flex justify-between items-center w-full mb-10 text-base font-display tracking-wider border-b-2 border-[#00ff66]/20 pb-4 relative z-20">
                  <div className="flex items-center gap-2 text-[#00f0ff] glowing-text-cyan">
                    <span>XP: MENSTRUAL_EDU LEVEL 99</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#00ff66] glowing-text-green">
                    <span>PLAYER 01</span>
                    <span className="hidden sm:inline-block font-mono text-lg bg-[#0e1e16] border border-[#00ff66]/30 px-2 rounded font-bold text-[#00ff66]">
                      [██████████] 100%
                    </span>
                  </div>
                </div>

                {/* Core 3D Arcade Title Deck */}
                <div className="space-y-6 relative z-20 my-6">
                  {/* Yellow/Green Blocky 3D Display Year Text */}
                  <motion.div
                    initial={{ y: -15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <span className="pixel-3d-text-yellow text-4xl sm:text-5xl md:text-6xl tracking-[0.15em] block leading-none">
                      MISSION：
                    </span>
                  </motion.div>

                  {/* Pink Double Outline Blocky Main Title Text */}
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h1 className="pixel-3d-title-pink text-5xl sm:text-6xl md:text-8xl leading-none uppercase select-none my-4">
                      粉色珍珠音調
                    </h1>
                  </motion.div>

                  {/* Cyan / Green Glowing Action HUD Text */}
                  <motion.div
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <span className="pixel-3d-title-green text-xl sm:text-2xl md:text-3xl block font-display tracking-widest mt-2">
                      珍珠星球探險家您好，歡迎挑戰。
                    </span>
                  </motion.div>
                </div>

                {/* START CAPSULE BUTTON (Styled directly as [START] in screenshot) */}
                <div className="flex justify-center pt-8 relative z-20">
                  <button 
                    onClick={() => setState('NAME_INPUT')} 
                    className="pixel-arcade-start-btn text-base md:text-lg px-14 py-4 rounded-full scale-105 active:scale-95 transition-transform"
                    id="arcade-start-btn"
                  >
                    START 啟航
                  </button>
                </div>
              </div>
            </motion.section>
          )}

          {state === 'NAME_INPUT' && (
            <motion.section 
              key="name-input" 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="max-w-xl mx-auto space-y-10 text-center py-16"
            >
              <div className="space-y-4">
                <div className="flex justify-center">
                  <PixelRocketShip size={96} />
                </div>
                <h2 className="text-3xl font-display text-[#ff00a0] glowing-text-pink uppercase">[ 星艦身分登錄 ]</h2>
                <p className="text-slate-300 font-serif text-base leading-relaxed">
                  「協助外星人完成地球研究的互動冒險！請在密鍵中登錄您的稱呼與生命年歲，以安全讀取異星生命基因。」
                </p>
              </div>
              
              {/* Cyber styled border container */}
              <div className="border-4 border-[#00f0ff] p-8 bg-[#12102e] rounded-xl shadow-[4px_4px_0px_#ffd32a] space-y-8">
                <div className="space-y-2 text-left">
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#ff00a0] font-bold">● 登錄星艦特助代號 Name</label>
                  <input 
                    type="text" 
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="請在此輸入代號 (1-10 字)..."
                    className="w-full bg-slate-950 border-2 border-[#ff00a0]/60 rounded-xl p-4 text-center text-xl font-serif text-[#00ff66] glowing-text-green focus:outline-none focus:border-[#00f0ff] transition-all placeholder:text-slate-700 font-bold"
                  />
                </div>

                <div className="space-y-2 text-left">
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#00f0ff] font-bold">● 登錄生命年歲 Age</label>
                  <input 
                    type="number" 
                    value={playerAge}
                    onChange={(e) => setPlayerAge(e.target.value)}
                    placeholder="請輸入探險者年齡..."
                    min="1"
                    max="120"
                    className="w-full bg-slate-950 border-2 border-[#00f0ff]/60 rounded-xl p-4 text-center text-xl font-serif text-amber-300 glowing-text-pink focus:outline-none focus:border-[#ff00a0] transition-all placeholder:text-slate-700 font-bold"
                  />
                </div>

                <p className="text-[11px] font-mono text-slate-400 tracking-widest uppercase text-center">
                  SUGGESTED NAME LENGTH: 1 TO 10 GLYPHS • PUBLIC METRICS ENROLLED
                </p>
              </div>

              <button 
                disabled={!playerName.trim() || !playerAge.trim()} 
                onClick={() => nav('PROFILE_INTRO')} 
                className="w-full pixel-btn-green !py-5"
              >
                解鎖並啟航冒險 ☄
              </button>
            </motion.section>
          )}

          {state === 'PROFILE_INTRO' && (
            <motion.section 
              key="profile-intro" 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="max-w-xl mx-auto space-y-8 flex flex-col items-center py-10"
            >
              {/* Level 01 Header */}
              <div className="w-full flex flex-col items-center border-b-4 border-dotted border-[#ff00a0]/30 pb-4 text-center">
                <span className="pixel-3d-title-pink !text-3xl sm:!text-4xl block mb-1 select-none">
                  LEVEL 01
                </span>
                <span className="font-display text-sm tracking-widest text-[#00ff66] uppercase glowing-text-green">
                  Meet the space player • 探秘生命密碼
                </span>
              </div>

              {/* Left: Pink Handheld Nintendo 3DS Mockup (Main Visual and Character Unchanged) */}
              <div className="w-full flex flex-col justify-center items-center bg-gradient-to-br from-[#ff0080] to-[#b30059] p-6 rounded-[2rem] border-4 border-[#ff00ff] shadow-[8px_8px_0px_#00f0ff] relative overflow-hidden">
                {/* Metallic hardware decorations */}
                <div className="absolute top-4 left-6 w-3 h-3 rounded-full bg-[#070612]/30" />
                <div className="absolute top-4 right-6 w-3 h-3 rounded-full bg-[#070612]/30" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#070612]/30 rounded-full" />
                
                {/* 3DS Screen Viewport */}
                <div className="w-full bg-[#0e1e16] border-4 border-[#070612] rounded-xl p-4 flex flex-col items-center justify-center relative overflow-hidden aspect-[4/3] shadow-inner">
                  {/* Gridlines background */}
                  <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(0,255,102,0.15)_50%,transparent_50%)] bg-[size:100%_4px]" />
                  
                  {/* Floating Sparkly Star Icons inside screen */}
                  <div className="absolute top-4 left-4 text-[#fff300] text-lg animate-bounce duration-1000">★</div>
                  <div className="absolute bottom-6 right-4 text-[#fff300] text-lg animate-pulse">★</div>

                  {/* Cool Vector/CSS Character Portrait resembling the retro girl */}
                  <div className="relative w-28 h-28 flex flex-col items-center justify-center group mt-2">
                    {/* Buns with ribbons */}
                    <div className="absolute -top-2 -left-2 w-8 h-8 rounded-full bg-[#4e1150] border-2 border-white flex items-center justify-center">
                      <div className="w-5 h-2 bg-[#ff00a0] rounded-sm rotate-45" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#4e1150] border-2 border-white flex items-center justify-center">
                      <div className="w-5 h-2 bg-[#ff00a0] rounded-sm -rotate-45" />
                    </div>
                    
                    {/* Rounded head & curly brown hair */}
                    <div className="w-24 h-24 rounded-full bg-[#ffd2a0] border-4 border-[#4e1150] overflow-hidden relative shadow-md">
                      {/* Curly hair back overlay */}
                      <div className="absolute top-0 left-0 w-full h-8 bg-[#5c2a18]" />
                      {/* Face hair sides */}
                      <div className="absolute top-0 left-0 w-5 h-16 bg-[#5c2a18]" />
                      {/* Sweet retro anime eyes */}
                      <div className="absolute top-9 left-5 w-4 h-5 bg-[#070612] rounded-full flex flex-col items-center justify-start p-0.5">
                        <div className="w-1.5 h-1.5 bg-white rounded-full self-start" />
                        <div className="w-0.5 h-0.5 bg-white rounded-full self-end mt-1" />
                      </div>
                      <div className="absolute top-9 right-5 w-4 h-5 bg-[#070612] rounded-full flex flex-col items-center justify-start p-0.5">
                        <div className="w-1.5 h-1.5 bg-white rounded-full self-start" />
                        <div className="w-0.5 h-0.5 bg-white rounded-full self-end mt-1" />
                      </div>
                      {/* Cheeks and smile */}
                      <div className="absolute top-14 left-4 w-2 h-1 bg-[#ff4da6] rounded-full" />
                      <div className="absolute top-14 right-4 w-2 h-1 bg-[#ff4da6] rounded-full" />
                      <div className="absolute top-14 left-1/2 -translate-x-1/2 w-4 h-2 border-b-2 border-[#5c2a18] rounded-b-md" />
                      
                      {/* Uniform collar */}
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-4 bg-[#c8b3e6] border-t-2 border-[#4e1150] flex justify-center">
                        <div className="w-3 h-3 bg-white rotate-45 -mt-2 border border-[#4e1150]" />
                      </div>
                    </div>
                  </div>

                  {/* Display readout below character */}
                  <div className="mt-4 bg-[#070612]/85 border-t-2 border-[#00ff66]/30 py-2 px-4 rounded w-full text-center">
                    <span className="font-display text-[13px] text-[#00ff66] glowing-text-green uppercase tracking-wider">
                      CADET DECODER • ACTIVE
                    </span>
                  </div>
                </div>

                {/* D-Pad and Action Buttons hardware below */}
                <div className="w-full flex justify-between items-center mt-4 px-2">
                  {/* D-Pad */}
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <div className="absolute w-10 h-3 bg-[#0a0a14] rounded-sm" />
                    <div className="absolute w-3 h-10 bg-[#0a0a14] rounded-sm" />
                    <div className="w-3 h-3 bg-[#1d1d2b] rounded-full z-10" />
                  </div>
                  
                  {/* Speaker slots */}
                  <div className="flex gap-1">
                    <div className="w-1 h-3 bg-[#0a0a14] rounded-full" />
                    <div className="w-1 h-3 bg-[#0a0a14] rounded-full" />
                    <div className="w-1 h-3 bg-[#0a0a14] rounded-full" />
                  </div>

                  {/* Buttons A B X Y */}
                  <div className="grid grid-cols-3 gap-0.5 relative">
                    <div />
                    <div className="w-4 h-4 rounded-full bg-[#0a0a14] border border-[#ff00ff] flex items-center justify-center text-[10px] text-white">Y</div>
                    <div />
                    <div className="w-4 h-4 rounded-full bg-[#0a0a14] border border-[#ff00ff] flex items-center justify-center text-[10px] text-white">X</div>
                    <div className="w-4 h-4 rounded-full bg-[#0a0a14] border border-[#ff00ff] flex items-center justify-center text-[10px] text-white">A</div>
                    <div className="w-4 h-4 rounded-full bg-[#0a0a14] border border-[#ff00ff] flex items-center justify-center text-[10px] text-white">B</div>
                  </div>
                </div>
              </div>

              {/* Dialogue Box Profile Folder */}
              <div className="w-full bg-[#ffd4e5] p-6 sm:p-8 rounded-[2rem] border-4 border-[#ff00a0] shadow-[8px_8px_0px_#070612] flex flex-col justify-between text-slate-900">
                <div className="space-y-4">
                  {/* File Header Tab */}
                  <div className="inline-block bg-[#ff00a0] text-white font-display text-[13px] px-3 py-1 uppercase tracking-widest rounded-md font-bold">
                    Hello !! {playerName} 宇宙登陸卡
                  </div>
                  
                  {/* Profile details */}
                  <div className="space-y-3 font-serif text-base sm:text-lg text-[#4d0030]">
                    <p className="flex justify-between border-b border-[#ff00a0]/30 pb-1">
                      <strong className="font-display text-base text-[#ff00a0]">PLAYER ID:</strong>
                      <span className="font-bold">Space Cadet {playerName} (星際探索者)</span>
                    </p>
                    <p className="flex justify-between border-b border-[#ff00a0]/30 pb-1">
                      <strong className="font-display text-base text-[#ff00a0]">ROLE CLASS:</strong>
                      <span className="font-bold">Life-Science Navigator (生命防衛者)</span>
                    </p>
                    <p className="flex justify-between border-b border-[#ff00a0]/30 pb-1">
                      <strong className="font-display text-base text-[#ff00a0]">COSMIC DATA:</strong>
                      <span className="font-bold">生命年歲 {playerAge} 歲</span>
                    </p>
                    <p className="flex justify-between pt-1">
                      <strong className="font-display text-base text-[#ff00a0]">STATUS:</strong>
                      <span className="font-display text-sm bg-[#ff00a0] text-white px-3 py-1 rounded animate-pulse font-bold">
                        READY TO EXPLORE & WIN
                      </span>
                    </p>
                  </div>
                </div>

                <div className="bg-white/85 border-2 border-dashed border-[#ff00a0] p-3 rounded-xl mt-4">
                  <span className="text-[#ff00a0] font-sans text-base font-bold block mb-1">📋 珍珠星球智慧前導：</span>
                  <p className="text-[14px] text-slate-800 font-serif leading-relaxed font-bold">
                    「加入粉色音調試驗，用科學力量通曉身體潮汐規律，解鎖您的專屬執照勳章吧！」
                  </p>
                </div>
              </div>

              <button 
                onClick={() => nav('CHARACTERS_SHOWCASE')} 
                className="w-full pixel-btn-green !py-5 text-lg font-bold"
              >
                解鎖並召喚：星球神獸戰隊 ➔
              </button>
            </motion.section>
          )}

          {state === 'CHARACTERS_SHOWCASE' && (
            <motion.section 
              key="characters-showcase" 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="max-w-4xl mx-auto space-y-10 py-6 text-center"
            >
              <div className="space-y-3">
                <span className="text-[12px] font-mono tracking-widest text-[#00ff66] uppercase glowing-text-green font-bold block">
                  ✦ CO-COSMIC COMMANDERS OF ALPHA ✦
                </span>
                <span className="pixel-3d-title-pink !text-4xl sm:!text-5xl block select-none">
                  THE CHAMPIONS
                </span>
                <div className="h-1 w-24 bg-[#00f0ff] mx-auto rounded" />
              </div>

              {/* Row of 5 beautifully styled Alien Cards like Screenshot 2 */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-stretch justify-center">
                {/* Card 1: Hedgehog Spike */}
                <div className="flex flex-col bg-[#0c1825]/90 border-[3px] border-[#00f0ff] rounded-2xl p-4 shadow-[4px_4px_0px_#00f0ff/40] hover:shadow-[6px_6px_0px_#ff00a0] transition-all duration-300 transform hover:-translate-y-2 group">
                  <div className="flex-1 flex items-center justify-center min-h-[100px] bg-[#12102e]/60 rounded-xl p-2 relative overflow-hidden mb-4">
                    <div className="absolute inset-0 bg-[#00f0ff]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative animate-bounce" style={{ animationDelay: '0s', animationDuration: '2s' }}>
                      <HedgehogSpikeAlien size={72} />
                    </div>
                  </div>
                  <div className="bg-[#00f0ff] text-slate-950 font-sans font-black text-[12px] tracking-wider text-center py-1.5 rounded-lg uppercase shadow-inner">
                    逃生艙即興應變星人
                  </div>
                </div>

                {/* Card 2: Snail Flower */}
                <div className="flex flex-col bg-[#0c1825]/90 border-[3px] border-[#00f0ff] rounded-2xl p-4 shadow-[4px_4px_0px_#00f0ff/40] hover:shadow-[6px_6px_0px_#ff00a0] transition-all duration-300 transform hover:-translate-y-2 group">
                  <div className="flex-1 flex items-center justify-center min-h-[100px] bg-[#12102e]/60 rounded-xl p-2 relative overflow-hidden mb-4">
                    <div className="absolute inset-0 bg-[#00f0ff]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative animate-bounce" style={{ animationDelay: '0.4s', animationDuration: '1.8s' }}>
                      <SnailFlowerAlien size={72} />
                    </div>
                  </div>
                  <div className="bg-[#00f0ff] text-slate-950 font-sans font-black text-[12px] tracking-wider text-center py-1.5 rounded-lg uppercase shadow-inner">
                    精選雷射裝甲星人
                  </div>
                </div>

                {/* Card 3: Mushroom Hat */}
                <div className="flex flex-col bg-[#0c1825]/90 border-[3px] border-[#00f0ff] rounded-2xl p-4 shadow-[4px_4px_0px_#00f0ff/40] hover:shadow-[6px_6px_0px_#ff00a0] transition-all duration-300 transform hover:-translate-y-2 group">
                  <div className="flex-1 flex-items-center justify-center min-h-[100px] bg-[#12102e]/60 rounded-xl p-2 relative overflow-hidden mb-4">
                    <div className="absolute inset-0 bg-[#00f0ff]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative animate-bounce" style={{ animationDelay: '0.8s', animationDuration: '2.2s' }}>
                      <MushroomHatAlien size={72} />
                    </div>
                  </div>
                  <div className="bg-[#00f0ff] text-slate-950 font-sans font-black text-[12px] tracking-wider text-center py-1.5 rounded-lg uppercase shadow-inner">
                    無重力極淨光盾星人
                  </div>
                </div>

                {/* Card 4: Pink Cloud */}
                <div className="flex flex-col bg-[#0c1825]/90 border-[3px] border-[#00f0ff] rounded-2xl p-4 shadow-[4px_4px_0px_#00f0ff/40] hover:shadow-[6px_6px_0px_#ff00a0] transition-all duration-300 transform hover:-translate-y-2 group">
                  <div className="flex-1 flex items-center justify-center min-h-[100px] bg-[#12102e]/60 rounded-xl p-2 relative overflow-hidden mb-4">
                    <div className="absolute inset-0 bg-[#00f0ff]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative animate-pulse">
                      <PinkCloudAlien size={72} />
                    </div>
                  </div>
                  <div className="bg-[#00f0ff] text-slate-950 font-sans font-black text-[12px] tracking-wider text-center py-1.5 rounded-lg uppercase shadow-inner">
                    波動引力協調星人
                  </div>
                </div>

                {/* Card 5: Green Octopus */}
                <div className="flex flex-col bg-[#0c1825]/90 border-[3px] border-[#00f0ff] rounded-2xl p-4 shadow-[4px_4px_0px_#00f0ff/40] hover:shadow-[6px_6px_0px_#ff00a0] transition-all duration-300 transform hover:-translate-y-2 group">
                  <div className="flex-1 flex items-center justify-center min-h-[100px] bg-[#12102e]/60 rounded-xl p-2 relative overflow-hidden mb-4">
                    <div className="absolute inset-0 bg-[#00f0ff]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative animate-bounce" style={{ animationDelay: '1.2s', animationDuration: '2.4s' }}>
                      <GreenOctopusAlien size={72} />
                    </div>
                  </div>
                  <div className="bg-[#00f0ff] text-slate-950 font-sans font-black text-[12px] tracking-wider text-center py-1.5 rounded-lg uppercase shadow-inner">
                    光腦智慧學者星人
                  </div>
                </div>
              </div>

              {/* Sub-text detail block and confirmation button */}
              <div className="border-4 border-[#ff00a0]/80 bg-[#12102e] p-8 rounded-[2rem] shadow-[8px_8px_0px_#070612] max-w-2xl mx-auto space-y-6">
                <div className="space-y-1">
                  <h3 className="text-xl font-display text-[#ff00a0] glowing-text-pink tracking-wider">
                    RISE AGAINST RUIN • 啟動星際防禦矩陣
                  </h3>
                  <div className="h-[2px] w-40 bg-[#ff00a0] mx-auto opacity-55" />
                </div>
                <p className="text-base sm:text-lg font-serif text-white/95 leading-relaxed font-bold">
                  「這群擁有強大生殖保衛智慧的精靈夥伴已經集結就位！
                  現在，讓我們聯手打破對生理現象的毒素誤解，
                  協助阿法記錄並解密地球女孩小敏的生殖之謎！」
                </p>
              </div>

              <div className="max-w-md mx-auto pt-4">
                <button 
                  onClick={() => nav('ROUND1_INTRO')} 
                  className="w-full pixel-btn-green !py-5 text-xl font-bold"
                >
                  展開地球日誌探險 ➔
                </button>
              </div>
            </motion.section>
          )}

          {state === 'ROUND1_INTRO' && (
            <StoryScreen 
              key={`r1s${scenarioIndex}`}
              scenario={ROUND1_SCENARIOS[scenarioIndex]} 
              onNext={(choice) => handleScenarioAnswer(choice, false)} 
            />
          )}

          {state === 'GAME1' && (
            <div className="text-center py-20 space-y-10 max-w-lg mx-auto">
              <div className="flex justify-center">
                <PixelRocketShip size={120} />
              </div>
              <h2 className="text-3xl font-display text-[#00ff66] glowing-text-green uppercase animate-pulse leading-normal">
                地球研究數據・彙整完畢！
              </h2>
              <div className="p-6 border-2 border-dashed border-[#00f0ff] bg-[#12102e] rounded-xl">
                <p className="text-slate-200 font-serif leading-relaxed text-sm italic font-bold">
                  阿法正在全力彙整並傳輸您在測驗中所收集的生命數據，正校準澤塔星的量子接收頻率...
                </p>
              </div>
              <button 
                className="pixel-btn-pink w-full !py-5 text-base font-bold" 
                onClick={() => {
                  saveResult(playerName, parseInt(playerAge) || 18, r1Scores, r1Scores, correctCount1, 0);
                  setState('RESULT1');
                }}
              >
                生成觀測科學研究報告 ▶
              </button>
            </div>
          )}

          {state === 'RESULT1' && (
            <RadarLayout 
              data={getRadarData(r1Scores)} 
              title={`${playerName} 地球特助研究光譜`} 
              description={`${playerName} 協助阿法完成月經奧秘規律研究的防護屬性分布。雷達頂點代表該面向在考核中的良好發揮程度。`}
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <CharacterResultCard role={getAdvantageRole(r1Scores)} />
                <div className="flex-1 space-y-6">
                  {/* Alpha's Final Observation Report */}
                  <div className="border-4 border-[#00f0ff] bg-[#0c1825] p-6 rounded-2xl shadow-[4px_4px_0px_#ff00a0] space-y-4">
                    <div className="flex items-center gap-2 border-b border-[#00f0ff]/20 pb-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#00ff66] animate-pulse" />
                      <span className="text-xs font-mono text-[#00ff66] tracking-widest uppercase font-bold">【阿法觀測最終回報】</span>
                    </div>
                    <p className="text-lg text-slate-100 font-serif leading-relaxed italic font-bold">
                      「觀測任務完成！感謝地球特助的幫忙，我已經完全解構了『月經的全貌』。這不僅僅是流血，而是一個融合荷爾蒙、子宮與全身系統的精美循環。我要帶著這些珍貴的知識回澤塔星了，地球女性，真的太令人敬佩了！」
                    </p>
                    <div className="text-xs font-mono text-amber-400 font-bold">
                      ★ 答對題數：{correctCount1} / {ROUND1_SCENARIOS.length} 題 (百分之百實證導向)
                    </div>
                  </div>

                  {/* Core Attribute Box */}
                  <div className="p-6 border-4 border-[#ff00a0] bg-[#12102e] rounded-xl shadow-[4px_4px_0px_#00ff66] space-y-4">
                    <div className="flex items-center gap-3 text-[#ff00a0]">
                      <Award size={24} />
                      <h4 className="text-lg font-display uppercase tracking-wider text-[#ff00a0] glowing-text-pink">
                        核心特質 : {THEME_LABELS[getAdvantageRole(r1Scores).theme as keyof PlayerScore]}
                      </h4>
                    </div>
                    <p className="text-base font-serif leading-relaxed text-slate-200">
                      「您對『{getAdvantageRole(r1Scores).name.split(' (')[0]}』完美親和！
                      這讓同行的旅人在健康與科學認知中對您充滿信心。您是當之無愧的衛教奇點領航員！」
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <button 
                      onClick={() => {
                        setScenarioIndex(0);
                        setState('ROUND2_INTRO');
                      }} 
                      className="pixel-btn-pink w-full !py-5 text-xl font-bold uppercase tracking-wider text-white shadow-[0_0_15px_rgba(255,0,160,0.6)] animate-pulse"
                    >
                      前往第二回合「粉色專家試驗」 ▶
                    </button>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <button 
                        onClick={() => setState('PAMPHLETS')} 
                        className="pixel-btn-cyan w-full !py-4"
                      >
                        解鎖【衛生教育生存電子手冊】◀
                      </button>
                      <button 
                        onClick={() => {
                          setScenarioIndex(0);
                          setCorrectCount1(0);
                          setCorrectCount2(0);
                          setR1Scores({ knowledge: 0, hormones: 0, hygiene: 0, products: 0, scenario: 0 });
                          setR2Scores({ knowledge: 0, hormones: 0, hygiene: 0, products: 0, scenario: 0 });
                          setState('LANDING');
                        }} 
                        className="pixel-btn-green w-full !py-4"
                      >
                        回首頁重新觀測 ▶
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </RadarLayout>
          )}

          {state === 'PAMPHLETS' && (
            <motion.section 
              key="pamphlets" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="max-w-6xl mx-auto space-y-16"
            >
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-display text-[#00f0ff] glowing-text-cyan uppercase">星際防護生存手冊</h2>
                <p className="text-slate-300 font-serif text-lg font-semibold">「隨身的微型磁儲單晶片，防範身體軌道偏離星圖。」</p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {PAMPHLETS.map((p, idx) => {
                  const borderClasses = [
                    'border-[#9d4edd] shadow-[#fa26a0]',
                    'border-[#00ff66] shadow-[#9d4edd]',
                    'border-[#ff00a0] shadow-[#00f0ff]',
                    'border-[#00f0ff] shadow-[#ffd32a]'
                  ];
                  return (
                    <div 
                      key={p.id} 
                      className={`p-6 bg-[#12102e] border-4 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${borderClasses[idx % borderClasses.length]} text-center space-y-4 hover:-translate-y-1 transition-all`}
                    >
                      <div className="w-12 h-12 bg-slate-900 border-2 border-[#00f0ff] rounded-lg flex items-center justify-center mx-auto text-[#00f0ff] shadow-[2px_2px_0px_#00f0ff]">
                        <BookOpen size={20} />
                      </div>
                      <h4 className="font-display text-base text-[#00ff66] glowing-text-green h-12 flex items-center justify-center leading-normal">
                        {p.title}
                      </h4>
                      <p className="text-sm text-slate-200 leading-relaxed font-serif text-left font-semibold">
                        {p.content}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="text-center">
                <button 
                  onClick={() => {
                    setScenarioIndex(0);
                    setState('ROUND2_INTRO');
                  }} 
                  className="pixel-btn-pink !px-16 !py-5 text-base"
                >
                  跳躍重力圈：進入第二回合「粉色專家試驗」 ▶
                </button>
              </div>
            </motion.section>
          )}

          {state === 'ROUND2_INTRO' && (
            <StoryScreen 
              key={`r2s${scenarioIndex}`}
              scenario={ROUND2_SCENARIOS[scenarioIndex]} 
              onNext={(choice) => handleScenarioAnswer(choice, true)} 
            />
          )}

          {state === 'GAME2' && (
            <div className="text-center py-20 space-y-10 max-w-lg mx-auto">
              <div className="flex justify-center flex-col items-center">
                <div className="relative animate-bounce">
                  <PinkCloudAlien size={120} />
                </div>
              </div>
              <h2 className="text-3xl font-display text-[#ff00a0] glowing-text-pink uppercase animate-pulse leading-normal">
                雙星軌道試驗・考評完畢！
              </h2>
              <div className="p-6 border-2 border-dashed border-[#ff001c] bg-[#12102e] rounded-xl">
                <p className="text-slate-200 font-serif leading-relaxed text-sm italic font-bold">
                  珍珠星球總控中心正在重疊與校調您在「第一回合」與「第二回合」中淬煉的防禦波幅，一份終極「粉色專家執照星圖」即將鋪展...
                </p>
              </div>
              <button 
                className="pixel-btn-pink w-full !py-5 text-base font-bold" 
                onClick={async () => {
                  await saveResult(playerName, parseInt(playerAge) || 18, r1Scores, r2Scores, correctCount1, correctCount2);
                  setState('RESULT2');
                }}
              >
                生成雙星重疊進升執照評估 ▶
              </button>
            </div>
          )}

          {state === 'RESULT2' && (
            <RadarLayout 
              data={getRadarData(r1Scores, r2Scores)} 
              title={`${playerName} 進階專家進化極值`} 
              description="這份震撼的雙星重疊光譜見證了您的卓越成長。青藍波區是第一輪的起點原點能量，櫻粉波區展現了您在第二星系通曉「粉色專家試驗」後的特質極限進境！"
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {(() => {
                  const finalScores = {
                    knowledge: (r1Scores.knowledge || 0) + (r2Scores.knowledge || 0),
                    hormones: (r1Scores.hormones || 0) + (r2Scores.hormones || 0),
                    hygiene: (r1Scores.hygiene || 0) + (r2Scores.hygiene || 0),
                    products: (r1Scores.products || 0) + (r2Scores.products || 0),
                    scenario: (r1Scores.scenario || 0) + (r2Scores.scenario || 0),
                  };
                  const finalRole = getAdvantageRole(finalScores);
                  return (
                    <div className="w-full md:w-auto space-y-4">
                      <CharacterResultCard role={finalRole} />
                    </div>
                  );
                })()}

                <div className="flex-1 space-y-6">
                  {/* Character Mental Rapport Mapping Box */}
                  {(() => {
                    const finalScores = {
                      knowledge: (r1Scores.knowledge || 0) + (r2Scores.knowledge || 0),
                      hormones: (r1Scores.hormones || 0) + (r2Scores.hormones || 0),
                      hygiene: (r1Scores.hygiene || 0) + (r2Scores.hygiene || 0),
                      products: (r1Scores.products || 0) + (r2Scores.products || 0),
                      scenario: (r1Scores.scenario || 0) + (r2Scores.scenario || 0),
                    };
                    const isLuchia = (finalScores.hormones + finalScores.scenario) > (finalScores.knowledge + finalScores.hygiene);
                    const charInfo = isLuchia ? CHARACTER_ROLES.luchia : CHARACTER_ROLES.hanon;
                    const isLuchiaColor = isLuchia ? 'text-[#ff00a0]' : 'text-[#00f0ff]';
                    return (
                      <div className="border-4 border-[#ff00a0] bg-[#12102e] p-6 rounded-2xl shadow-[4px_4px_0px_#00ff66] space-y-4">
                        <div className="flex items-center gap-3 border-b border-[#ff00a0]/20 pb-3">
                          <div className="w-12 h-12 rounded-full border-2 border-[#ff00a0] overflow-hidden flex items-center justify-center bg-slate-900 shadow-sm shadow-[#ff00a0]/45">
                            {isLuchia ? <PinkCloudAlien size={44} /> : <GreenOctopusAlien size={44} />}
                          </div>
                          <div>
                            <span className="text-xs font-mono text-[#00ff66] tracking-widest uppercase font-bold">【珍珠心靈星軌契合】</span>
                            <h4 className={`text-lg font-display font-bold ${isLuchiaColor}`}>{charInfo.role} (靈魂共震度: 100%)</h4>
                          </div>
                        </div>
                        <p className="text-[15px] text-slate-100 font-serif leading-relaxed italic font-bold">
                          「{charInfo.description}」
                        </p>
                        <div className="text-xs text-amber-300 font-mono font-bold flex justify-between">
                          <span>★ 第一輪答對：{correctCount1} / {ROUND1_SCENARIOS.length} 題</span>
                          <span>★ 第二輪答對：{correctCount2} / {ROUND2_SCENARIOS.length} 題</span>
                        </div>
                      </div>
                    );
                  })()}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <button 
                      onClick={() => setState('FINAL_CONCERT')} 
                      className="pixel-btn-pink w-full !py-4"
                    >
                      前往珍珠星球謝幕艙 ✰
                    </button>
                    <button 
                      onClick={() => {
                        setScenarioIndex(0);
                        setCorrectCount1(0);
                        setCorrectCount2(0);
                        setR1Scores({ knowledge: 0, hormones: 0, hygiene: 0, products: 0, scenario: 0 });
                        setR2Scores({ knowledge: 0, hormones: 0, hygiene: 0, products: 0, scenario: 0 });
                        setState('LANDING');
                      }} 
                      className="pixel-btn-cyan w-full !py-4"
                    >
                      重置全新試驗航向 ↻
                    </button>
                  </div>
                </div>
              </div>
            </RadarLayout>
          )}

          {state === 'FINAL_CONCERT' && (
             <motion.section 
               key="final" 
               initial={{ opacity: 0, scale: 0.95 }} 
               animate={{ opacity: 1, scale: 1 }} 
               className="max-w-3xl mx-auto text-center space-y-12 py-12"
             >
               <div className="space-y-6">
                <div className="flex justify-center">
                  <GreenOctopusAlien size={140} />
                </div>
                <h2 className="text-4xl lg:text-5xl font-display text-[#00ff66] glowing-text-green uppercase tracking-wide leading-normal">
                  探險家 {playerName}，終極授勳！
                </h2>
                <div className="p-8 border-4 border-[#9d4edd] bg-[#12102e] rounded-xl shadow-[6px_6px_0px_#ff00a0] max-w-xl mx-auto">
                  <p className="text-lg text-slate-200 font-serif leading-relaxed italic font-bold">
                    「這並非冒險的劃下句點，粉色珍珠音調的衛教之聲將在整個雙星軌道悠揚共振。願妳在每次流量潮汐中，都能掌握冷靜而極致美麗的高維主權！」
                  </p>
                </div>
               </div>
               <div className="flex flex-col sm:flex-row justify-center gap-6">
                <button className="pixel-btn-pink !px-12 !py-5" onClick={() => {
                  setScenarioIndex(0);
                  setCorrectCount1(0);
                  setCorrectCount2(0);
                  setR1Scores({ knowledge: 0, hormones: 0, hygiene: 0, products: 0, scenario: 0 });
                  setR2Scores({ knowledge: 0, hormones: 0, hygiene: 0, products: 0, scenario: 0 });
                  setState('LANDING');
                }}>
                  重置研究航向 ↻
                </button>
                <button className="pixel-btn-green !px-12 !py-5" onClick={() => window.print()}>
                  輸出異星地球特助勳章 🖨
                </button>
               </div>
             </motion.section>
          )}

          {state === 'HOST_DASHBOARD' && (() => {
            const filteredResults = allResults.filter(r => 
              r.playerName.toLowerCase().includes(hostSearch.toLowerCase())
            );

            const sortedResults = [...filteredResults].sort((a, b) => {
              let valA: any;
              let valB: any;
              
              if (hostSortKey === 'createdAt') {
                valA = a.createdAt?.seconds || 0;
                valB = b.createdAt?.seconds || 0;
              } else {
                valA = a[hostSortKey] ?? 0;
                valB = b[hostSortKey] ?? 0;
              }
              
              if (typeof valA === 'string') {
                return hostSortOrder === 'asc' 
                  ? valA.localeCompare(valB) 
                  : valB.localeCompare(valA);
              } else {
                return hostSortOrder === 'asc' 
                  ? (valA - valB) 
                  : (valB - valA);
              }
            });

            const totalCount1 = allResults.reduce((acc, r) => acc + (r.correctCount1 || 0), 0);
            const avgCount1 = allResults.length ? (totalCount1 / allResults.length).toFixed(1) : '0';

            const validAges = allResults.filter(r => r.age && !isNaN(Number(r.age)));
            const avgAge = validAges.length ? (validAges.reduce((sum, r) => sum + Number(r.age), 0) / validAges.length).toFixed(1) : '0';

            const distributionData = getDistributionData();
            const averageRadarData = getAverageRadarData();

            const handleSort = (key: 'correctCount1' | 'correctCount2' | 'improvement' | 'createdAt') => {
              if (hostSortKey === key) {
                setHostSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
              } else {
                setHostSortKey(key);
                setHostSortOrder('desc');
              }
            };

            return (
              <motion.section 
                key="host" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="max-w-6xl mx-auto space-y-10"
              >
                {/* Leaderboard host header */}
                <div className="border-4 border-[#ff00a0] bg-[#12102e] p-8 rounded-2xl shadow-[6px_6px_0px_#00ff66] flex flex-col md:flex-row justify-between items-center gap-6">
                  <div>
                    <h2 className="text-3xl font-display uppercase tracking-widest text-[#ff00a0] glowing-text-pink leading-normal">星際領航主控終端</h2>
                    <p className="text-[14px] font-mono uppercase tracking-[0.3em] text-slate-350 mt-2 font-bold">HOST CENTRAL DIRECTORY TERMINAL</p>
                  </div>
                  <div className="flex gap-4">
                    <button onClick={handleClearRecords} className="pixel-btn-pink !text-white border-red-500 hover:bg-red-500/10">
                      清除終端數據
                    </button>
                    <button onClick={() => setState('LANDING')} className="pixel-btn-green">
                      返回起航點
                    </button>
                  </div>
                </div>

                {/* Main Statistical HUD */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="border-4 border-[#00ff66] bg-[#0c1812] p-6 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,255,102,0.15)] flex flex-col justify-between">
                    <div>
                      <span className="text-[12px] font-mono uppercase tracking-wider text-slate-400 block mb-1">完成探索人次</span>
                      <h4 className="text-4xl font-display text-[#00ff66] glowing-text-green">{allResults.length} 人</h4>
                    </div>
                    <p className="text-xs text-slate-400 font-serif mt-4">今日全艦隊在衛教課堂科學探索之累計登陸人次數據。</p>
                  </div>

                  <div className="border-4 border-[#00f0ff] bg-[#05141c] p-6 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,240,255,0.15)] flex flex-col justify-between">
                    <div>
                      <span className="text-[12px] font-mono uppercase tracking-wider text-slate-400 block mb-1">全體平均答對題數</span>
                      <h4 className="text-4xl font-display text-[#00f0ff] glowing-text-cyan">{avgCount1} / {ROUND1_SCENARIOS.length} 題</h4>
                    </div>
                    <p className="text-xs text-slate-400 font-serif mt-4">代表學員在 {ROUND1_SCENARIOS.length} 核心課堂衛教關卡中之平均答對表現。</p>
                  </div>

                  <div className="border-4 border-[#ffd32a] bg-[#1a1705] p-6 rounded-xl shadow-[4px_4px_0px_0px_rgba(255,211,42,0.15)] flex flex-col justify-between">
                    <div>
                      <span className="text-[12px] font-mono uppercase tracking-wider text-slate-400 block mb-1">探險隊員平均年齡</span>
                      <h4 className="text-4xl font-display text-[#ffd32a] glowing-text-pink">{avgAge} 歲</h4>
                    </div>
                    <p className="text-xs text-slate-400 font-serif mt-4">已登錄受試課堂學員年齡層均值，反映目標教育客群之生理年齡定位區間。</p>
                  </div>
                </div>

                {/* Charts Grid */}
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Recharts BarChart: Correct Answers count distribution */}
                  <div className="border-4 border-[#00ff66] bg-[#0c1812] p-6 rounded-xl shadow-[4px_4px_0px_#ffd32a] space-y-4">
                    <h3 className="text-lg font-display text-[#00ff66] glowing-text-green uppercase tracking-wide flex items-center gap-2">
                      <BarChart3 size={18} /> 地球科學研究答對題數分佈 [DISTRIBUTION]
                    </h3>
                    <div className="h-[260px] w-full pt-4">
                      {allResults.length === 0 ? (
                        <div className="h-full flex items-center justify-center text-slate-500 font-serif italic text-sm">今日暫無探測作答統計</div>
                      ) : (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={distributionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <XAxis dataKey="name" stroke="#00ff66" tick={{ fill: '#a0a5cf', fontSize: 12, fontWeight: 'bold' }} />
                            <YAxis stroke="#00ff66" tick={{ fill: '#a0a5cf', fontSize: 12, fontWeight: 'bold' }} allowDecimals={false} />
                            <Tooltip 
                              contentStyle={{ backgroundColor: '#12102e', borderColor: '#00ff66', borderWidth: 2, borderRadius: 8, color: '#fff' }}
                              labelStyle={{ color: '#00f0ff', fontWeight: 'bold', fontFamily: 'monospace' }}
                            />
                            <Bar dataKey="人數" radius={[6, 6, 0, 0]}>
                              {distributionData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index >= 2 ? '#00ff66' : '#ff00a0'} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </div>

                  {/* Recharts RadarChart: Average dimensions scores */}
                  <div className="border-4 border-[#00f0ff] bg-[#05141c] p-6 rounded-xl shadow-[4px_4px_0px_#9d4edd] space-y-4">
                    <h3 className="text-lg font-display text-[#00f0ff] glowing-text-cyan uppercase tracking-wide flex items-center gap-2">
                      <Compass size={18} /> 五維生理學特質雷達分佈 [ATTRIBUTES]
                    </h3>
                    <div className="h-[260px] w-full pt-2 text-slate-350">
                      {allResults.length === 0 ? (
                        <div className="h-full flex items-center justify-center text-slate-500 font-serif italic text-sm">今日暫無生理特質統計</div>
                      ) : (
                        <ResponsiveContainer width="100%" height="100%">
                          <RadarChart cx="50%" cy="50%" outerRadius="75%" data={averageRadarData}>
                            <PolarGrid stroke="#00f0ff" strokeOpacity={0.2} />
                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#00f0ff', fontSize: 10, fontWeight: 'bold' }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#00f0ff" strokeOpacity={0.3} tick={{ fill: '#a0a5cf' }} />
                            <Radar name="全艦隊平均指數" dataKey="平均得分" stroke="#00f0ff" fill="#00f0ff" fillOpacity={0.25} />
                            <Legend wrapperStyle={{ fontSize: 11, fontFamily: 'monospace', color: '#fff', paddingTop: 8 }} />
                          </RadarChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </div>
                </div>

                {/* Players Database Manifest Grid */}
                <div className="border-4 border-[#9d4edd] bg-[#12102e] rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_#ff00a0] space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-[#9d4edd]/30 pb-6">
                    <div className="space-y-1">
                      <h3 className="text-2xl font-display text-[#ff00a0] glowing-text-pink uppercase tracking-wide flex items-center gap-3">
                        <Users size={22} className="text-[#ff00a0]" /> 探險隊員登錄總賬冊 [LEDGER]
                      </h3>
                      <p className="text-xs text-slate-400 font-serif">點擊表頭可以自定義切換排序基準。點擊任一列解鎖玩家微觀報告。</p>
                    </div>

                    {/* Compact Saturated Search Box */}
                    <div className="relative max-w-sm w-full">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-[#ff00a0]" />
                      </div>
                      <input
                        type="text"
                        value={hostSearch}
                        onChange={(e) => setHostSearch(e.target.value)}
                        placeholder="搜尋隊員代號名稱..."
                        className="w-full bg-[#0a0915] border-2 border-[#ff00a0] rounded-xl pl-10 pr-4 py-2 text-sm text-[#00ff66] font-bold focus:outline-none focus:ring-2 focus:ring-[#00ff66]/50 placeholder:text-slate-600 transition-all"
                      />
                      {hostSearch && (
                        <button onClick={() => setHostSearch('')} className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#ff00a0] hover:text-white">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Tablet Grid */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-serif text-sm">
                      <thead>
                        <tr className="border-b-4 border-slate-800 text-slate-400 text-xs font-mono uppercase tracking-wider bg-slate-950/50">
                          <th className="py-4 px-4 text-[#ffd32a]">#</th>
                          <th className="py-4 px-4 text-white">探險者姓名與年齡</th>
                          
                          <th 
                            onClick={() => handleSort('correctCount1')}
                            className="py-4 px-4 hover:bg-slate-950 cursor-pointer text-slate-200 transition-colors select-none"
                          >
                            <div className="flex items-center gap-1">
                              科學答對題數 (共 {ROUND1_SCENARIOS.length} 題)
                              <ArrowUpDown size={12} className={hostSortKey === 'correctCount1' ? 'text-[#00ff66]' : 'text-slate-600'} />
                            </div>
                          </th>

                          <th 
                            onClick={() => handleSort('createdAt')}
                            className="py-4 px-4 hover:bg-slate-950 cursor-pointer text-slate-200 transition-colors select-none"
                          >
                            <div className="flex items-center gap-1">
                              登錄星曆時間
                              <ArrowUpDown size={12} className={hostSortKey === 'createdAt' ? 'text-[#00ff66]' : 'text-slate-600'} />
                            </div>
                          </th>
                          <th className="py-4 px-4 text-right text-[#00f0ff]">操作</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y-2 divide-slate-900">
                        {isLoadingResults ? (
                          <tr>
                            <td colSpan={5} className="py-12 text-center text-slate-500 font-serif italic">
                              正在進行量子數據流同步中...
                            </td>
                          </tr>
                        ) : sortedResults.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="py-12 text-center text-slate-500 font-serif italic">
                              {hostSearch ? '無符合該代號之隊員紀錄' : '今日未登記到任何玩家紀錄'}
                            </td>
                          </tr>
                        ) : (
                          sortedResults.map((r, idx) => {
                            const isSelected = selectedResult?.id === r.id;
                            const advRole = getAdvantageRole(r.r1Scores);
                            return (
                              <tr 
                                key={r.id || idx}
                                onClick={() => setSelectedResult(r)}
                                className={`group cursor-pointer transition-all ${isSelected ? 'bg-gradient-to-r from-[#ff00a0]/15 to-[#00f0ff]/15 font-bold border-l-4 border-l-[#ff00a0]' : 'hover:bg-slate-950/30'}`}
                              >
                                <td className="py-4 px-4 font-mono font-bold text-slate-400">
                                  {idx + 1}
                                </td>
                                <td className="py-4 px-4">
                                  <div className="flex flex-col">
                                    <span className="text-white font-bold tracking-wide text-base group-hover:text-[#00ff66] transition-colors">
                                      {r.playerName} <span className="text-amber-300 text-sm">({r.age ?? '探險'}歲)</span>
                                    </span>
                                    <span className="text-[11px] font-mono text-[#ff00a0] font-semibold mt-0.5">{advRole.name.split(' (')[0]}</span>
                                  </div>
                                </td>
                                <td className="py-4 px-4 font-mono text-[#00ff66] font-bold text-base">
                                  {r.correctCount1 ?? 0} / {ROUND1_SCENARIOS.length} 題
                                </td>
                                <td className="py-4 px-4 text-xs font-mono text-slate-400">
                                  {formatTimestamp(r.createdAt)}
                                </td>
                                <td className="py-4 px-4 text-right">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedResult(r);
                                    }}
                                    className="px-3 py-1 font-mono text-[10px] uppercase font-bold border-2 border-[#00f0ff] rounded bg-[#00f0ff]/10 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-black transition-all"
                                  >
                                    檢視
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Selected Cadet Micro-Quantum Inspector Dialog (Detail Modal Overlay) */}
                <AnimatePresence>
                  {selectedResult && (() => {
                    const r = selectedResult;
                    const r1Sum = (r.r1Scores.knowledge || 0) + (r.r1Scores.hormones || 0) + (r.r1Scores.hygiene || 0) + (r.r1Scores.products || 0) + (r.r1Scores.scenario || 0);
                    const r2Sum = (r.r2Scores.knowledge || 0) + (r.r2Scores.hormones || 0) + (r.r2Scores.hygiene || 0) + (r.r2Scores.products || 0) + (r.r2Scores.scenario || 0);
                    const advRole = getAdvantageRole(r.r2Scores);
                    const playerRadarData = getRadarData(r.r1Scores, r.r2Scores);
                    return (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-[#070612]/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
                        onClick={() => setSelectedResult(null)}
                      >
                        <motion.div 
                          initial={{ scale: 0.95, y: 15 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0.95, y: 15 }}
                          onClick={(e) => e.stopPropagation()}
                          className="w-full max-w-4xl bg-[#12102e] border-4 border-[#00f0ff] rounded-[2rem] p-6 sm:p-8 shadow-[0_0_50px_rgba(0,240,255,0.3)] max-h-[90vh] overflow-y-auto space-y-6 relative text-slate-100"
                        >
                          {/* Close indicator button */}
                          <button 
                            onClick={() => setSelectedResult(null)}
                            className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-900 border-2 border-slate-700 hover:border-[#ff00a0] p-1.5 rounded-full transition-all"
                          >
                            <X size={18} />
                          </button>

                          {/* Detail HUD Header */}
                          <div className="border-b-2 border-[#00f0ff]/20 pb-4 text-center md:text-left">
                            <span className="inline-block bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff] text-[11px] font-mono px-3 py-1 rounded-full uppercase tracking-wider font-bold mb-2">
                              CADET REPORT • 微觀數據
                            </span>
                            <h3 className="text-3xl font-display text-white mt-1">探險隊員：<span className="text-[#00ff66] glowing-text-green font-bold">{r.playerName}</span></h3>
                            <p className="text-xs text-slate-400 font-mono mt-1">星歷登記時間: {formatTimestamp(r.createdAt)}</p>
                          </div>

                          <div className="grid md:grid-cols-12 gap-8">
                            {/* General Meta Infocard (Left side) */}
                            <div className="md:col-span-5 space-y-4">
                              <div className="bg-[#ffd4e5] border-4 border-[#ff00a0] rounded-2xl p-5 text-slate-900 space-y-4">
                                <span className="inline-block bg-[#ff00a0] text-white font-display text-[12px] px-3 py-1 uppercase tracking-widest rounded-md font-bold">
                                  PLAYER BIO / 生命檔案
                                </span>
                                
                                <div className="space-y-3 font-serif text-base text-[#4d0030]">
                                  <p className="flex justify-between border-b border-[#ff00a0]/20 pb-1">
                                    <strong className="font-display text-sm text-[#ff00a0]">生理防護勳章:</strong>
                                    <span className="font-bold text-sm text-[#4d0030]">{advRole.name.split(' (')[0]}</span>
                                  </p>
                                  <p className="flex justify-between border-b border-[#ff00a0]/20 pb-1">
                                    <strong className="font-display text-sm text-[#ff00a0]">勳章特質代號:</strong>
                                    <span className="font-mono text-sm font-bold uppercase">{advRole.theme}</span>
                                  </p>
                                  <p className="flex justify-between border-b border-[#ff00a0]/30 pb-1">
                                    <strong className="font-display text-sm text-[#ff00a0]">隊員年齡:</strong>
                                    <span className="font-mono text-sm font-bold text-slate-800">{r.age ?? '探險'} 歲</span>
                                  </p>
                                  <p className="flex justify-between border-b border-[#ff00a0]/30 pb-1">
                                    <strong className="font-display text-sm text-[#ff00a0]">答對題數得分:</strong>
                                    <span className="font-mono text-sm font-bold text-[#ff00a0]">{r.correctCount1} / {ROUND1_SCENARIOS.length} 題</span>
                                  </p>
                                </div>

                                <div className="bg-white/80 border border-[#ff00a0]/20 p-3 rounded-lg text-xs leading-relaxed text-slate-800 font-bold">
                                  <strong>指揮官評核簡述：</strong><br/>
                                  「該隊員在第二引力星系中展現出高超的自我防守適應度，答對題數提升與特質能壓進步展現出無比強悍的生命探索能量！」
                                </div>
                              </div>

                              {/* Categorized comparison detail score items */}
                              <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-3">
                                <h4 className="text-xs font-mono text-[#00f0ff] uppercase tracking-wider font-bold">各星域重力得分（R1 → R2）</h4>
                                <div className="space-y-2.5 text-xs">
                                  {Object.keys(THEME_LABELS).map(key => {
                                    const score1 = r.r1Scores[key as keyof PlayerScore] || 0;
                                    const score2 = r.r2Scores[key as keyof PlayerScore] || 0;
                                    const label = THEME_LABELS[key as keyof PlayerScore];
                                    return (
                                      <div key={key} className="space-y-1">
                                        <div className="flex justify-between font-serif text-slate-300">
                                          <span>• {label}</span>
                                          <span className="font-mono text-[11px] font-bold">
                                            {score1} <span className="text-[#00f0ff]">→</span> <span className="text-[#00ff66]">{score2}</span> ({(score2 - score1) >= 0 ? '+' : ''}{score2 - score1})
                                          </span>
                                        </div>
                                        <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden flex">
                                          <div className="bg-[#ff00a0] h-full" style={{ width: `${score1}%` }} />
                                          <div className="bg-[#00ff66] h-full" style={{ width: `${Math.max(0, score2 - score1)}%` }} />
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>

                            {/* Recharts RadarChart Comparison (Right side) */}
                            <div className="md:col-span-7 flex flex-col justify-between space-y-4">
                              <div className="border-4 border-[#00f0ff] bg-slate-950 p-6 rounded-2xl flex flex-col items-center justify-center">
                                <span className="text-xs font-mono text-[#00f0ff] uppercase tracking-widest font-bold mb-4">引力能壓覆合圖 [R1 VS R2 COMPARISON]</span>
                                <div className="h-[280px] w-full text-slate-400">
                                  <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={playerRadarData}>
                                      <PolarGrid stroke="#00f0ff" strokeOpacity={0.2} />
                                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#00f0ff', fontSize: 9, fontWeight: 'bold' }} />
                                      <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#00f0ff" strokeOpacity={0.3} tick={{ fill: '#a0a5cf' }} />
                                      <Radar name="第一星系能壓 (R1)" dataKey="A" stroke="#ff00a0" fill="#ff00a0" fillOpacity={0.15} />
                                      <Radar name="第二星系能壓 (R2)" dataKey="B" stroke="#00ff66" fill="#00ff66" fillOpacity={0.25} />
                                      <Legend wrapperStyle={{ fontSize: 10, fontFamily: 'monospace', color: '#fff', paddingTop: 6 }} />
                                    </RadarChart>
                                  </ResponsiveContainer>
                                </div>
                              </div>

                              <div className="flex gap-4">
                                <button 
                                  onClick={() => setSelectedResult(null)}
                                  className="w-full py-3 text-center pixel-btn-cyan text-xs"
                                >
                                  確認並關閉微觀探阻
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    );
                  })()}
                </AnimatePresence>
              </motion.section>
            );
          })()}
        </AnimatePresence>
      </main>

      {/* Custom Host authentication Dialog */}
      <AnimatePresence>
        {showHostAuthModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#070612]/92 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-md bg-[#12102e] border-4 border-[#ff00a0] rounded-2xl p-6 sm:p-8 shadow-[0_0_40px_rgba(255,0,160,0.3)] relative text-slate-100 space-y-6"
            >
              {/* Close indicator button */}
              <button 
                onClick={() => setShowHostAuthModal(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-900 border-2 border-slate-700 hover:border-[#ff00a0] p-1.5 rounded-full transition-all"
              >
                <X size={16} />
              </button>

              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-lg bg-[#12102e] border-2 border-[#ff00a0] flex items-center justify-center mx-auto shadow-[2px_2px_0px_#ff00a0]">
                  <Sliders className="text-[#ff00a0] w-6 h-6 animate-pulse" />
                </div>
                <h3 className="text-2xl font-display uppercase tracking-widest text-[#ff00a0] glowing-text-pink">星際領航安全授權</h3>
                <p className="text-[10px] font-mono text-slate-400 tracking-[0.2em] font-bold">GALACTIC BACKEND AUTHORIZATION</p>
              </div>

              <form onSubmit={(e) => handleHostAuthSubmit(e)} className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase text-slate-300 font-bold tracking-wider">請輸入主控端存取密碼：</label>
                  <input 
                    type="password"
                    value={hostPassword}
                    onChange={(e) => {
                      setHostPassword(e.target.value);
                      if (hostPasswordError) setHostPasswordError('');
                    }}
                    placeholder="請輸入主控存取解鎖電波..."
                    autoFocus
                    className="w-full bg-slate-950 border-2 border-[#00f0ff] rounded-xl px-4 py-3 text-sm font-semibold text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#00ff66]/50 transition-all font-mono"
                  />
                </div>

                {hostPasswordError && (
                  <div className="flex items-center gap-2 text-xs text-red-400 font-serif border border-red-500/30 bg-red-500/10 p-2.5 rounded-lg animate-pulse font-bold">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>{hostPasswordError}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <button 
                    type="button"
                    onClick={() => setShowHostAuthModal(false)}
                    className="py-2.5 font-mono text-xs uppercase font-bold border-2 border-slate-700 hover:border-white rounded bg-slate-900/50 text-slate-400 hover:text-white transition-all"
                  >
                    中斷取消
                  </button>
                  <button 
                    type="submit"
                    className="py-2.5 font-mono text-xs uppercase font-bold border-2 border-[#00ff66] rounded bg-[#00ff66]/10 text-[#00ff66] hover:bg-[#00ff66] hover:text-black transition-all shadow-[2px_2px_0px_rgba(0,255,102,0.2)]"
                  >
                    認證解鎖
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Retro footer */}
      <footer className="py-12 border-t-4 border-[#00f0ff]/40 text-center space-y-6 relative z-10 bg-[#0a0915]">
          <div className="flex justify-center gap-12 font-display text-[13px] uppercase tracking-widest text-[#00ff66] glowing-text-green font-bold">
            <span className="opacity-60">EXPLORE</span>
            <span>PROTECT</span>
            <span className="opacity-60">GLOW</span>
          </div>
          <p className="text-[12px] font-mono uppercase font-bold tracking-[0.3em] opacity-40 text-slate-400">
            ALIEN TEST © 2026 • GALACTIC BIOME SYSTEM INC.
          </p>
      </footer>
    </div>
  );
}
