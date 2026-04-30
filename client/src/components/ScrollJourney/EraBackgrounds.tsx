/* Scenery layers for each era */

export function RoadTripBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Sky gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-400 via-sky-300 to-amber-200" />

      {/* Sun */}
      <div className="absolute top-8 right-24">
        <div
          className="w-20 h-20 rounded-full bg-yellow-300 shadow-[0_0_40px_#FCD34D]"
          style={{ animation: 'heartBeat 3s ease-in-out infinite' }}
        />
        {/* Rays */}
        <div
          className="absolute inset-0 -m-4"
          style={{ animation: 'sunRays 12s linear infinite' }}
        >
          {[0, 45, 90, 135].map(deg => (
            <div
              key={deg}
              className="absolute w-1 h-32 bg-yellow-200 opacity-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 origin-center"
              style={{ transform: `translateX(-50%) translateY(-50%) rotate(${deg}deg)` }}
            />
          ))}
        </div>
      </div>

      {/* Clouds */}
      <div
        className="absolute top-12 left-16"
        style={{ animation: 'cloud 20s linear infinite' }}
      >
        <CloudShape color="white" scale={1.2} />
      </div>
      <div
        className="absolute top-20 left-1/3"
        style={{ animation: 'cloud 28s linear infinite 4s' }}
      >
        <CloudShape color="white" scale={0.9} />
      </div>
      <div
        className="absolute top-8 left-2/3"
        style={{ animation: 'cloud 24s linear infinite 8s' }}
      >
        <CloudShape color="white" scale={1.1} />
      </div>

      {/* Distant mountains / hills */}
      <svg className="absolute bottom-32 left-0 w-full" viewBox="0 0 1200 200" preserveAspectRatio="none">
        <path d="M0,200 L0,120 Q150,40 300,100 Q450,160 600,80 Q750,0 900,90 Q1050,180 1200,100 L1200,200 Z" fill="#78A86A" opacity="0.6" />
        <path d="M0,200 L0,150 Q200,80 400,130 Q600,180 800,110 Q1000,40 1200,140 L1200,200 Z" fill="#8FBC70" opacity="0.7" />
      </svg>

      {/* Trees along the road */}
      {[60, 200, 380, 560, 720, 900].map((x, i) => (
        <Tree key={i} x={x} size={i % 2 === 0 ? 'lg' : 'sm'} color="#5A8A3A" />
      ))}

      {/* Road */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-stone-700 to-stone-600" />
      {/* Road markings */}
      <div className="absolute bottom-12 left-0 right-0 h-3 flex gap-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="h-full bg-yellow-300"
            style={{
              width: '40px',
              marginRight: '40px',
              animation: 'roadDash 0.8s linear infinite',
              animationDelay: `${i * -0.08}s`,
            }}
          />
        ))}
      </div>
      {/* Road shoulder */}
      <div className="absolute bottom-24 left-0 right-0 h-1 bg-yellow-200 opacity-60" />
      <div className="absolute bottom-4 left-0 right-0 h-1 bg-yellow-200 opacity-60" />

      {/* Roadside signs */}
      <div className="absolute bottom-28 right-40">
        <div className="bg-green-700 text-white font-display text-sm px-3 py-1 rounded border-2 border-green-900 shadow-lg">
          ↗ Adventures
        </div>
        <div className="w-1 h-8 bg-gray-600 mx-auto" />
      </div>
    </div>
  )
}

export function DogEraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-blue-200 to-green-200" />

      {/* Fluffy clouds */}
      <div
        className="absolute top-10 left-10"
        style={{ animation: 'cloud 25s linear infinite' }}
      >
        <CloudShape color="white" scale={1.3} />
      </div>
      <div
        className="absolute top-16 right-20"
        style={{ animation: 'cloud 30s linear infinite 5s' }}
      >
        <CloudShape color="white" scale={1.0} />
      </div>

      {/* Birds */}
      <div
        className="absolute top-24 left-1/4"
        style={{ animation: 'birdsFloat 8s ease-in-out infinite' }}
      >
        <svg viewBox="0 0 60 20" width="60" height="20">
          <path d="M5,10 Q15,2 25,10" stroke="#374151" strokeWidth="2" fill="none" />
          <path d="M35,10 Q45,2 55,10" stroke="#374151" strokeWidth="2" fill="none" />
        </svg>
      </div>

      {/* Distant treeline */}
      <svg className="absolute bottom-40 left-0 w-full" viewBox="0 0 1200 200" preserveAspectRatio="none">
        <path d="M0,200 L0,60 Q50,20 100,60 Q150,100 200,50 Q250,0 300,50 Q350,100 400,40 Q450,0 500,50 Q550,100 600,30 Q650,0 700,50 Q750,100 800,40 Q850,0 900,50 Q950,100 1000,40 Q1050,0 1100,50 Q1150,100 1200,40 L1200,200 Z"
          fill="#4A7C40" opacity="0.5" />
      </svg>

      {/* Park ground - lush green */}
      <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-green-600 via-green-500 to-green-400" />

      {/* Grass tufts */}
      {Array.from({ length: 18 }).map((_, i) => (
        <GrassTuft key={i} x={i * 70 + 20} />
      ))}

      {/* Path */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-amber-700 to-amber-600 opacity-60" style={{ clipPath: 'polygon(0 100%, 5% 0, 95% 0, 100% 100%)' }} />

      {/* Flowers */}
      {[100, 250, 420, 600, 780, 950].map((x, i) => (
        <Flower key={i} x={x} color={['#EF4444', '#F472B6', '#FBBF24', '#A855F7'][i % 4]} />
      ))}

      {/* Butterfly */}
      <div
        className="absolute"
        style={{ top: '35%', left: '40%', animation: 'birdsFloat 5s ease-in-out infinite' }}
      >
        <svg viewBox="0 0 40 30" width="40" height="30">
          <ellipse cx="12" cy="14" rx="12" ry="8" fill="#F472B6" opacity="0.8"
            style={{ animation: 'butterflyWing 0.3s ease-in-out infinite', transformOrigin: 'right center' }} />
          <ellipse cx="28" cy="14" rx="12" ry="8" fill="#F472B6" opacity="0.8"
            style={{ animation: 'butterflyWing 0.3s ease-in-out infinite 0.15s', transformOrigin: 'left center' }} />
          <line x1="20" y1="6" x2="20" y2="22" stroke="#374151" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Park bench */}
      <div className="absolute bottom-36 right-32">
        <svg viewBox="0 0 80 50" width="80" height="50">
          <rect x="5" y="20" width="70" height="8" rx="3" fill="#8B6914" />
          <rect x="5" y="30" width="70" height="6" rx="2" fill="#A0771E" />
          <rect x="10" y="36" width="8" height="14" rx="2" fill="#6B4F10" />
          <rect x="62" y="36" width="8" height="14" rx="2" fill="#6B4F10" />
        </svg>
      </div>

      {/* Paw print trail on the ground */}
      {[80, 200, 340, 490, 640].map((x, i) => (
        <div
          key={i}
          className="absolute text-2xl opacity-40"
          style={{ bottom: `${60 + (i % 3) * 10}px`, left: `${x}px` }}
        >
          🐾
        </div>
      ))}
    </div>
  )
}

export function WesEraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Dreamy gradient sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-300 via-pink-200 to-yellow-100" />

      {/* Stars */}
      {Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          className="absolute text-yellow-300"
          style={{
            top: `${5 + Math.random() * 55}%`,
            left: `${Math.random() * 100}%`,
            fontSize: `${10 + Math.random() * 16}px`,
            animation: `starTwinkle ${1 + Math.random() * 2}s ease-in-out infinite ${Math.random() * 2}s`,
          }}
        >
          {['⭐', '✨', '💫', '🌟'][i % 4]}
        </div>
      ))}

      {/* Moon */}
      <div className="absolute top-8 left-16">
        <div className="w-16 h-16 rounded-full bg-yellow-200 shadow-[0_0_30px_#FDE68A]" style={{ animation: 'heartBeat 4s ease-in-out infinite' }}>
          <div className="w-12 h-12 rounded-full bg-purple-300 absolute top-1 left-3 opacity-50" />
        </div>
      </div>

      {/* Clouds — soft and dreamy */}
      <div className="absolute top-16 right-12" style={{ animation: 'cloud 35s linear infinite' }}>
        <CloudShape color="#E9D5FF" scale={1.2} />
      </div>
      <div className="absolute top-24 left-1/2" style={{ animation: 'cloud 40s linear infinite 6s' }}>
        <CloudShape color="#FCE7F3" scale={0.8} />
      </div>

      {/* Distant nursery skyline */}
      <svg className="absolute bottom-32 left-0 w-full" viewBox="0 0 1200 180" preserveAspectRatio="none">
        {/* Hospital building (left) */}
        <rect x="30" y="40" width="100" height="140" fill="#F3E8FF" />
        <rect x="50" y="20" width="60" height="30" fill="#E9D5FF" />
        {/* Cross symbol */}
        <rect x="70" y="60" width="20" height="6" fill="#C084FC" />
        <rect x="76" y="54" width="8" height="18" fill="#C084FC" />
        {/* Windows */}
        {[60, 70, 80, 90].map((y, i) => [50, 80, 110].map((x, j) => (
          <rect key={`${i}-${j}`} x={x} y={y} width="14" height="10" rx="2" fill="#A5B4FC" opacity="0.7" />
        )))}
        {/* Home building (right) */}
        <rect x="900" y="80" width="120" height="100" fill="#FEF3C7" />
        <polygon points="900,80 960,20 1020,80" fill="#FDE68A" />
        <rect x="940" y="110" width="40" height="70" rx="4" fill="#D97706" />
        <rect x="910" y="95" width="25" height="20" rx="3" fill="#BAE6FD" />
        <rect x="985" y="95" width="25" height="20" rx="3" fill="#BAE6FD" />
        {/* Heart on the house */}
        <text x="946" y="72" fontSize="20" fill="#EF4444">❤️</text>
        {/* Rolling hills connecting them */}
        <path d="M130,180 Q300,80 500,140 Q700,200 900,80" stroke="none" fill="#D8B4FE" opacity="0.3" />
      </svg>

      {/* Nursery floor — warm wood */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-amber-200 via-amber-100 to-yellow-50" />
      {/* Floor planks */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="absolute bottom-0 bg-amber-300 opacity-30"
          style={{
            left: `${i * 160}px`,
            width: '150px',
            height: '128px',
            borderRight: '2px solid #D97706',
          }}
        />
      ))}

      {/* Floating hearts */}
      {[100, 280, 460, 640, 820].map((x, i) => (
        <div
          key={i}
          className="absolute text-2xl"
          style={{
            bottom: `${140 + (i % 3) * 30}px`,
            left: `${x}px`,
            animation: `starFloat ${2 + i * 0.3}s ease-in-out infinite ${i * 0.5}s`,
          }}
        >
          {['❤️', '💜', '💛', '💕', '🌸'][i]}
        </div>
      ))}

      {/* Baby mobile hanging from top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2">
        <div className="w-0.5 h-16 bg-purple-300 mx-auto" />
        <div className="flex gap-6 items-end">
          {['🌙', '⭐', '☁️', '🌈'].map((emoji, i) => (
            <div
              key={i}
              className="flex flex-col items-center"
              style={{ animation: `characterFloat ${2 + i * 0.3}s ease-in-out infinite ${i * 0.4}s` }}
            >
              <div className="w-px h-8 bg-purple-200" />
              <span className="text-2xl">{emoji}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Helper shapes
function CloudShape({ color, scale }: { color: string; scale: number }) {
  return (
    <svg viewBox="0 0 120 60" width={120 * scale} height={60 * scale}>
      <ellipse cx="60" cy="40" rx="55" ry="20" fill={color} opacity="0.9" />
      <ellipse cx="45" cy="35" rx="25" ry="20" fill={color} />
      <ellipse cx="75" cy="32" rx="22" ry="18" fill={color} />
      <ellipse cx="58" cy="28" rx="20" ry="18" fill={color} />
    </svg>
  )
}

function Tree({ x, size, color }: { x: number; size: 'sm' | 'lg'; color: string }) {
  const h = size === 'lg' ? 80 : 55
  return (
    <div className="absolute bottom-28" style={{ left: `${x}px` }}>
      <svg viewBox={`0 0 50 ${h + 20}`} width={size === 'lg' ? 50 : 36} height={h + 20}>
        <rect x="20" y={h} width="10" height="20" fill="#8B6914" />
        <polygon points={`25,0 5,${h * 0.5} 45,${h * 0.5}`} fill={color} />
        <polygon points={`25,${h * 0.2} 2,${h * 0.75} 48,${h * 0.75}`} fill={color} />
        <polygon points={`25,${h * 0.4} 0,${h} 50,${h}`} fill={color} />
      </svg>
    </div>
  )
}

function GrassTuft({ x }: { x: number }) {
  return (
    <div
      className="absolute"
      style={{ bottom: '168px', left: `${x}px`, animation: 'grassSway 2s ease-in-out infinite', animationDelay: `${x * 0.01}s` }}
    >
      <svg viewBox="0 0 20 30" width="20" height="30">
        <path d="M10,30 Q8,15 5,5" stroke="#4CAF50" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M10,30 Q10,14 10,2" stroke="#66BB6A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M10,30 Q12,15 15,5" stroke="#4CAF50" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  )
}

function Flower({ x, color }: { x: number; color: string }) {
  return (
    <div
      className="absolute bottom-40"
      style={{ left: `${x}px`, animation: 'grassSway 3s ease-in-out infinite', animationDelay: `${x * 0.005}s` }}
    >
      <svg viewBox="0 0 30 40" width="24" height="32">
        <line x1="15" y1="40" x2="15" y2="20" stroke="#4CAF50" strokeWidth="2.5" />
        <circle cx="15" cy="15" r="6" fill={color} />
        <circle cx="15" cy="15" r="3.5" fill="#FCD34D" />
        {[0, 72, 144, 216, 288].map(deg => (
          <ellipse
            key={deg}
            cx={15 + Math.cos(deg * Math.PI / 180) * 8}
            cy={15 + Math.sin(deg * Math.PI / 180) * 8}
            rx="4" ry="3"
            fill={color}
            transform={`rotate(${deg}, ${15 + Math.cos(deg * Math.PI / 180) * 8}, ${15 + Math.sin(deg * Math.PI / 180) * 8})`}
          />
        ))}
      </svg>
    </div>
  )
}
