import { motion, AnimatePresence } from 'framer-motion'

type CharacterType = 'car' | 'dog-rider' | 'baby'

function CarCharacter() {
  return (
    <svg viewBox="0 0 160 100" width="220" height="140" xmlns="http://www.w3.org/2000/svg">
      {/* Exhaust puffs */}
      <circle
        cx="12" cy="62" r="5" fill="white" opacity="0.7"
        style={{ animation: 'exhaustPuff 0.8s ease-out infinite' }}
      />
      <circle
        cx="8" cy="60" r="3" fill="white" opacity="0.5"
        style={{ animation: 'exhaustPuff 0.8s ease-out infinite 0.2s' }}
      />

      {/* Car body group — bounces */}
      <g style={{ animation: 'carWobble 0.5s ease-in-out infinite' }}>
        {/* Main body */}
        <rect x="18" y="42" width="128" height="40" rx="10" fill="#FBBF24" />
        {/* Roof */}
        <rect x="35" y="22" width="78" height="28" rx="10" fill="#F59E0B" />
        {/* Front windshield */}
        <rect x="90" y="25" width="18" height="19" rx="5" fill="#BAE6FD" opacity="0.9" />
        {/* Back window */}
        <rect x="40" y="25" width="22" height="19" rx="5" fill="#BAE6FD" opacity="0.9" />
        {/* Mid window */}
        <rect x="66" y="25" width="20" height="19" rx="5" fill="#BAE6FD" opacity="0.9" />
        {/* Headlight */}
        <ellipse cx="148" cy="55" rx="6" ry="5" fill="#FEF08A" />
        <ellipse cx="147" cy="55" rx="4" ry="3" fill="white" opacity="0.8" />
        {/* Tail light */}
        <ellipse cx="18" cy="55" rx="5" ry="4" fill="#FCA5A5" />
        {/* Door lines */}
        <line x1="70" y1="44" x2="70" y2="80" stroke="#D97706" strokeWidth="1.5" />
        <line x1="110" y1="44" x2="110" y2="80" stroke="#D97706" strokeWidth="1.5" />
        {/* Door handles */}
        <rect x="78" y="58" width="12" height="3" rx="1.5" fill="#D97706" />
        <rect x="118" y="58" width="12" height="3" rx="1.5" fill="#D97706" />
        {/* Antenna */}
        <line x1="100" y1="22" x2="100" y2="10" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        <circle cx="100" cy="9" r="3" fill="#FCD34D" />
        {/* Front bumper */}
        <rect x="140" y="68" width="16" height="8" rx="4" fill="#D97706" />
        {/* Side stripe */}
        <line x1="18" y1="64" x2="146" y2="64" stroke="#D97706" strokeWidth="2" opacity="0.5" />
      </g>

      {/* Front wheel — spinning separately */}
      <g style={{ transformOrigin: '124px 82px', animation: 'wheelSpin 0.6s linear infinite' }}>
        <circle cx="124" cy="82" r="18" fill="#1F2937" />
        <circle cx="124" cy="82" r="12" fill="#374151" />
        <circle cx="124" cy="82" r="4" fill="#9CA3AF" />
        <line x1="124" y1="64" x2="124" y2="100" stroke="#6B7280" strokeWidth="2.5" />
        <line x1="106" y1="82" x2="142" y2="82" stroke="#6B7280" strokeWidth="2.5" />
        <line x1="111" y1="69" x2="137" y2="95" stroke="#6B7280" strokeWidth="2" />
        <line x1="137" y1="69" x2="111" y2="95" stroke="#6B7280" strokeWidth="2" />
      </g>

      {/* Rear wheel */}
      <g style={{ transformOrigin: '50px 82px', animation: 'wheelSpin 0.6s linear infinite' }}>
        <circle cx="50" cy="82" r="18" fill="#1F2937" />
        <circle cx="50" cy="82" r="12" fill="#374151" />
        <circle cx="50" cy="82" r="4" fill="#9CA3AF" />
        <line x1="50" y1="64" x2="50" y2="100" stroke="#6B7280" strokeWidth="2.5" />
        <line x1="32" y1="82" x2="68" y2="82" stroke="#6B7280" strokeWidth="2.5" />
        <line x1="37" y1="69" x2="63" y2="95" stroke="#6B7280" strokeWidth="2" />
        <line x1="63" y1="69" x2="37" y2="95" stroke="#6B7280" strokeWidth="2" />
      </g>
    </svg>
  )
}

function DogRiderCharacter() {
  return (
    <svg viewBox="0 0 200 140" width="240" height="168" xmlns="http://www.w3.org/2000/svg">
      {/* Dog body group */}
      <g style={{ animation: 'dogTrot 0.5s ease-in-out infinite' }}>
        {/* Back legs */}
        <g style={{ transformOrigin: '60px 100px', animation: 'legSwingAlt 0.4s ease-in-out infinite' }}>
          <rect x="50" y="100" width="14" height="32" rx="7" fill="#D4A017" />
          <ellipse cx="57" cy="134" rx="10" ry="6" fill="#B8860B" />
        </g>
        <g style={{ transformOrigin: '80px 100px', animation: 'legSwing 0.4s ease-in-out infinite 0.1s' }}>
          <rect x="70" y="100" width="14" height="32" rx="7" fill="#C8941A" />
          <ellipse cx="77" cy="134" rx="10" ry="6" fill="#B8860B" />
        </g>

        {/* Dog body — big fluffy oval */}
        <ellipse cx="100" cy="90" rx="72" ry="38" fill="#D4A017" />
        <ellipse cx="100" cy="88" rx="68" ry="34" fill="#E8B830" />
        {/* Belly lighter patch */}
        <ellipse cx="100" cy="96" rx="50" ry="22" fill="#F5D060" opacity="0.7" />

        {/* Front legs */}
        <g style={{ transformOrigin: '140px 100px', animation: 'legSwing 0.4s ease-in-out infinite' }}>
          <rect x="130" y="100" width="14" height="32" rx="7" fill="#D4A017" />
          <ellipse cx="137" cy="134" rx="10" ry="6" fill="#B8860B" />
        </g>
        <g style={{ transformOrigin: '160px 100px', animation: 'legSwingAlt 0.4s ease-in-out infinite 0.1s' }}>
          <rect x="150" y="100" width="14" height="32" rx="7" fill="#C8941A" />
          <ellipse cx="157" cy="134" rx="10" ry="6" fill="#B8860B" />
        </g>

        {/* Tail */}
        <g style={{ transformOrigin: '28px 76px', animation: 'tailWag 0.35s ease-in-out infinite' }}>
          <path d="M 28 76 Q 5 50 10 30" stroke="#E8B830" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path d="M 28 76 Q 5 50 10 30" stroke="#F5D060" strokeWidth="8" fill="none" strokeLinecap="round" />
        </g>

        {/* Dog head */}
        <ellipse cx="172" cy="72" rx="28" ry="26" fill="#D4A017" />
        <ellipse cx="172" cy="72" rx="25" ry="23" fill="#E8B830" />
        {/* Snout */}
        <ellipse cx="185" cy="80" rx="14" ry="10" fill="#C8941A" />
        <ellipse cx="185" cy="83" rx="8" ry="5" fill="#B8860B" />
        {/* Nose */}
        <ellipse cx="192" cy="78" rx="5" ry="3.5" fill="#3D2B1F" />
        {/* Nostrils */}
        <ellipse cx="190" cy="79" rx="1.5" ry="1" fill="#5D4037" />
        <ellipse cx="194" cy="79" rx="1.5" ry="1" fill="#5D4037" />
        {/* Mouth */}
        <path d="M 183 84 Q 188 90 194 84" stroke="#3D2B1F" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Tongue */}
        <ellipse cx="188" cy="90" rx="5" ry="4" fill="#EF9A9A" />
        {/* Eyes */}
        <ellipse cx="170" cy="67" rx="7" ry="7" fill="white" />
        <ellipse cx="171" cy="67" rx="5" ry="5" fill="#3D2B1F" />
        <circle cx="173" cy="65" r="1.5" fill="white" />
        {/* Ear — floppy */}
        <g style={{ transformOrigin: '160px 60px', animation: 'earFlop 0.5s ease-in-out infinite' }}>
          <path d="M 160 60 Q 148 58 144 75 Q 150 80 158 72 Z" fill="#C8941A" />
        </g>
        {/* Other ear (back) */}
        <ellipse cx="176" cy="50" rx="12" ry="8" fill="#C8941A" transform="rotate(-20, 176, 50)" />
        {/* Collar */}
        <rect x="155" y="88" width="28" height="8" rx="4" fill="#EF4444" />
        <circle cx="169" cy="92" r="3" fill="#FCD34D" />
      </g>

      {/* Rider — bounces with the dog */}
      <g style={{ animation: 'riderBounce 0.5s ease-in-out infinite' }}>
        {/* Body */}
        <ellipse cx="110" cy="62" rx="16" ry="18" fill="#F97316" />
        {/* Head */}
        <circle cx="110" cy="42" r="16" fill="#FBBF24" />
        {/* Hair */}
        <ellipse cx="110" cy="30" rx="15" ry="8" fill="#7C3AED" />
        <ellipse cx="96" cy="36" rx="6" ry="10" fill="#7C3AED" />
        <ellipse cx="124" cy="36" rx="6" ry="10" fill="#7C3AED" />
        {/* Face */}
        <circle cx="105" cy="42" r="2.5" fill="#3D2B1F" />
        <circle cx="115" cy="42" r="2.5" fill="#3D2B1F" />
        <path d="M 104 50 Q 110 56 116 50" stroke="#3D2B1F" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Cheeks */}
        <ellipse cx="102" cy="47" rx="4" ry="3" fill="#FCA5A5" opacity="0.7" />
        <ellipse cx="118" cy="47" rx="4" ry="3" fill="#FCA5A5" opacity="0.7" />
        {/* Arms */}
        <g style={{ transformOrigin: '94px 62px', animation: 'babyArm 0.5s ease-in-out infinite' }}>
          <rect x="84" y="58" width="12" height="24" rx="6" fill="#FBBF24" />
        </g>
        <g style={{ transformOrigin: '126px 62px', animation: 'babyArm 0.5s ease-in-out infinite 0.25s' }}>
          <rect x="124" y="58" width="12" height="24" rx="6" fill="#FBBF24" />
        </g>
        {/* Legs straddling the dog */}
        <rect x="96" y="76" width="11" height="18" rx="5" fill="#FBBF24" transform="rotate(-15, 101, 76)" />
        <rect x="113" y="76" width="11" height="18" rx="5" fill="#FBBF24" transform="rotate(15, 118, 76)" />
        {/* Shoes */}
        <ellipse cx="94" cy="94" rx="8" ry="5" fill="#7C3AED" />
        <ellipse cx="126" cy="94" rx="8" ry="5" fill="#7C3AED" />
      </g>
    </svg>
  )
}

function BabyCharacter() {
  return (
    <svg viewBox="0 0 200 140" width="240" height="168" xmlns="http://www.w3.org/2000/svg">
      {/* Log — rolls */}
      <g style={{ animation: 'logRoll 2s linear infinite' }}>
        <ellipse cx="100" cy="118" rx="70" ry="18" fill="#8B6914" />
        <ellipse cx="100" cy="118" rx="70" ry="18" fill="url(#woodGrain)" />
        {/* Wood grain lines */}
        <ellipse cx="100" cy="118" rx="65" ry="14" fill="none" stroke="#A0771E" strokeWidth="2" />
        <ellipse cx="100" cy="118" rx="55" ry="10" fill="none" stroke="#A0771E" strokeWidth="1.5" />
        <ellipse cx="100" cy="118" rx="40" ry="7" fill="none" stroke="#A0771E" strokeWidth="1" />
        <ellipse cx="100" cy="118" rx="25" ry="4" fill="none" stroke="#A0771E" strokeWidth="1" />
        {/* End cap of log */}
        <ellipse cx="170" cy="118" rx="18" ry="14" fill="#6B4F10" />
        <ellipse cx="170" cy="118" rx="14" ry="10" fill="#7D5A12" />
        <ellipse cx="170" cy="118" rx="8" ry="6" fill="#8B6914" />
        <ellipse cx="30" cy="118" rx="18" ry="14" fill="#6B4F10" />
        <ellipse cx="30" cy="118" rx="14" ry="10" fill="#7D5A12" />
        <ellipse cx="30" cy="118" rx="8" ry="6" fill="#8B6914" />
      </g>

      {/* Baby — happy bouncing on top of log */}
      <g style={{ animation: 'babyHappy 0.8s ease-in-out infinite' }}>
        {/* Body / onesie */}
        <ellipse cx="100" cy="86" rx="30" ry="32" fill="#E879F9" />
        <ellipse cx="100" cy="98" rx="28" ry="22" fill="#F0ABFC" />
        {/* Diaper area */}
        <ellipse cx="100" cy="108" rx="24" ry="14" fill="white" />
        <ellipse cx="100" cy="112" rx="20" ry="10" fill="#F5F5F5" />

        {/* Left arm */}
        <g style={{ transformOrigin: '72px 80px', animation: 'babyArm 0.5s ease-in-out infinite' }}>
          <ellipse cx="66" cy="88" rx="10" ry="16" fill="#FBBF24" transform="rotate(20, 66, 88)" />
          {/* Hand */}
          <circle cx="58" cy="100" r="9" fill="#FBBF24" />
          <ellipse cx="51" cy="97" rx="4" ry="3" fill="#F59E0B" />
          <ellipse cx="50" cy="103" rx="4" ry="3" fill="#F59E0B" />
        </g>
        {/* Right arm */}
        <g style={{ transformOrigin: '128px 80px', animation: 'babyArm 0.5s ease-in-out infinite 0.25s' }}>
          <ellipse cx="134" cy="88" rx="10" ry="16" fill="#FBBF24" transform="rotate(-20, 134, 88)" />
          <circle cx="142" cy="100" r="9" fill="#FBBF24" />
          <ellipse cx="149" cy="97" rx="4" ry="3" fill="#F59E0B" />
          <ellipse cx="150" cy="103" rx="4" ry="3" fill="#F59E0B" />
        </g>

        {/* Legs */}
        <ellipse cx="85" cy="118" rx="12" ry="9" fill="#FBBF24" />
        <ellipse cx="115" cy="118" rx="12" ry="9" fill="#FBBF24" />
        {/* Booties */}
        <ellipse cx="80" cy="124" rx="14" ry="8" fill="#E879F9" />
        <ellipse cx="120" cy="124" rx="14" ry="8" fill="#E879F9" />

        {/* Head */}
        <circle cx="100" cy="54" r="36" fill="#FBBF24" />
        {/* Cheeks */}
        <ellipse cx="82" cy="62" rx="8" ry="6" fill="#FCA5A5" opacity="0.8" />
        <ellipse cx="118" cy="62" rx="8" ry="6" fill="#FCA5A5" opacity="0.8" />
        {/* Eyes — big happy eyes */}
        <ellipse cx="88" cy="52" rx="8" ry="9" fill="white" />
        <ellipse cx="112" cy="52" rx="8" ry="9" fill="white" />
        <circle cx="90" cy="53" r="5" fill="#1F2937" />
        <circle cx="114" cy="53" r="5" fill="#1F2937" />
        <circle cx="92" cy="51" r="2" fill="white" />
        <circle cx="116" cy="51" r="2" fill="white" />
        {/* Nose */}
        <ellipse cx="100" cy="62" rx="4" ry="3" fill="#F59E0B" opacity="0.7" />
        {/* Big smile */}
        <path d="M 86 70 Q 100 82 114 70" stroke="#D97706" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Little tongue */}
        <ellipse cx="100" cy="78" rx="7" ry="5" fill="#FCA5A5" />
        {/* Hair tufts */}
        <path d="M 92 20 Q 88 10 84 14" stroke="#D97706" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M 100 18 Q 100 6 100 10" stroke="#D97706" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M 108 20 Q 112 10 116 14" stroke="#D97706" strokeWidth="5" fill="none" strokeLinecap="round" />
        {/* Tiny ears */}
        <ellipse cx="65" cy="54" rx="8" ry="10" fill="#F59E0B" />
        <ellipse cx="135" cy="54" rx="8" ry="10" fill="#F59E0B" />
        {/* Stars / sparkles around baby — floats */}
        <text x="34" y="36" fontSize="14" style={{ animation: 'starTwinkle 1s ease-in-out infinite' }}>⭐</text>
        <text x="152" y="36" fontSize="14" style={{ animation: 'starTwinkle 1s ease-in-out infinite 0.5s' }}>✨</text>
        <text x="142" y="70" fontSize="12" style={{ animation: 'starTwinkle 1.2s ease-in-out infinite 0.3s' }}>💫</text>
      </g>
    </svg>
  )
}

interface CharacterProps {
  type: CharacterType
}

export function Character({ type }: CharacterProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={type}
        initial={{ opacity: 0, scale: 0.7, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.7, y: 20 }}
        transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
        className="drop-shadow-2xl"
      >
        {type === 'car' && <CarCharacter />}
        {type === 'dog-rider' && <DogRiderCharacter />}
        {type === 'baby' && <BabyCharacter />}
      </motion.div>
    </AnimatePresence>
  )
}
