import { motion, AnimatePresence } from 'framer-motion'
import type { MascotMood } from '@/types'
import { cn } from '@/lib/utils'

interface MascotProps {
  mood: MascotMood
  className?: string
}

const FUR = '#FFF6EC'
const FUR_SHADE = '#FCE6D6'
const INK = '#5B4A44'
const BLUSH = '#F9B8C6'
const CREAM_EAR = '#FFDCE6'

/** Eyes: open + blinking, or closed (sleepy) arcs */
function Eyes({ mood }: { mood: MascotMood }) {
  if (mood === 'longBreak') {
    return (
      <g stroke={INK} strokeWidth={3.2} strokeLinecap="round" fill="none">
        <path d="M98 104 q8 6 16 0" />
        <path d="M126 104 q8 6 16 0" />
      </g>
    )
  }

  const squint = mood === 'focus'
  return (
    <g className="origin-center animate-blink" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
      {squint ? (
        <g stroke={INK} strokeWidth={3.4} strokeLinecap="round">
          <path d="M97 102 q9 -5 18 0" fill="none" />
          <path d="M125 102 q9 -5 18 0" fill="none" />
        </g>
      ) : (
        <>
          <circle cx={106} cy={103} r={5.4} fill={INK} />
          <circle cx={134} cy={103} r={5.4} fill={INK} />
          <circle cx={104} cy={101} r={1.6} fill="white" />
          <circle cx={132} cy={101} r={1.6} fill="white" />
        </>
      )}
    </g>
  )
}

function Mouth({ mood }: { mood: MascotMood }) {
  switch (mood) {
    case 'focus':
      return <path d="M112 118 q8 4 16 0" stroke={INK} strokeWidth={2.6} strokeLinecap="round" fill="none" />
    case 'shortBreak':
      return <path d="M110 117 q10 8 20 0" stroke={INK} strokeWidth={2.6} strokeLinecap="round" fill="none" />
    case 'longBreak':
      return <ellipse cx={120} cy={119} rx={3.2} ry={2.2} fill={INK} opacity={0.8} />
    case 'celebrate':
      return <path d="M106 115 q14 16 28 0 q-14 6 -28 0" fill={INK} opacity={0.9} />
    default:
      return <path d="M110 117 q10 6 20 0" stroke={INK} strokeWidth={2.6} strokeLinecap="round" fill="none" />
  }
}

function Glasses() {
  return (
    <g stroke={INK} strokeWidth={2.2} fill="rgba(255,255,255,0.35)">
      <circle cx={106} cy={103} r={12} />
      <circle cx={134} cy={103} r={12} />
      <line x1={118} y1={103} x2={122} y2={103} />
      <line x1={94} y1={100} x2={87} y2={97} strokeLinecap="round" />
      <line x1={146} y1={100} x2={153} y2={97} strokeLinecap="round" />
    </g>
  )
}

function Pencil() {
  return (
    <motion.g
      initial={{ rotate: -4, y: 0 }}
      animate={{ rotate: [-4, 2, -4], y: [0, -2, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformBox: 'fill-box', transformOrigin: 'bottom left' }}
    >
      <rect x={168} y={140} width={7} height={38} rx={2} fill="#E8B978" transform="rotate(24 171 159)" />
      <rect x={168} y={140} width={7} height={10} rx={2} fill="#F97B9E" transform="rotate(24 171 159)" />
      <polygon points="163,172 178,172 170,184" fill="#8B6B4F" transform="rotate(24 171 159)" />
    </motion.g>
  )
}

function TeaCup() {
  return (
    <g>
      <motion.g
        animate={{ opacity: [0.15, 0.7, 0.15], y: [0, -6, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M172 130 q-4 -8 0 -14" stroke="#CBD9EA" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <path d="M180 130 q-4 -8 0 -14" stroke="#CBD9EA" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      </motion.g>
      <path d="M164 138 h20 l-2 14 a8 8 0 0 1 -16 0 z" fill="#FFFFFF" stroke={INK} strokeWidth={1.6} />
      <path d="M184 141 q9 0 9 7 t-9 7" fill="none" stroke={INK} strokeWidth={1.6} />
      <ellipse cx={174} cy={139} rx={10} ry={2.4} fill="#E8D5BE" />
    </g>
  )
}

function Blanket() {
  return (
    <g>
      <path
        d="M56 172 q64 -26 128 0 v24 q-64 22 -128 0 z"
        fill="#E5D4F0"
        stroke="#D3B8E8"
        strokeWidth={1.5}
      />
      <path d="M70 178 q50 -16 100 0" stroke="#F2EAFB" strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M68 190 q52 -14 104 0" stroke="#F2EAFB" strokeWidth={2} fill="none" strokeLinecap="round" />
    </g>
  )
}

function ZzZ() {
  const letters = [
    { char: 'z', x: 168, y: 82, size: 12, delay: 0 },
    { char: 'z', x: 180, y: 66, size: 15, delay: 0.4 },
    { char: 'Z', x: 194, y: 48, size: 18, delay: 0.8 },
  ]
  return (
    <g className="font-heading" fontWeight={700} fill="#B98EDB">
      {letters.map((l, i) => (
        <motion.text
          key={i}
          x={l.x}
          y={l.y}
          fontSize={l.size}
          initial={{ opacity: 0, y: l.y + 6 }}
          animate={{ opacity: [0, 1, 0], y: [l.y + 6, l.y - 10] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: l.delay, ease: 'easeInOut' }}
        >
          {l.char}
        </motion.text>
      ))}
    </g>
  )
}

function Hearts() {
  const hearts = [
    { x: 70, y: 90, delay: 0 },
    { x: 170, y: 85, delay: 0.25 },
    { x: 120, y: 60, delay: 0.5 },
    { x: 95, y: 70, delay: 0.75 },
  ]
  return (
    <g>
      {hearts.map((h, i) => (
        <motion.path
          key={i}
          d="M0 3 C0 1 2 0 3.5 1.4 C5 0 7 1 7 3 C7 5 3.5 7.5 3.5 7.5 C3.5 7.5 0 5 0 3 Z"
          fill="#F9799F"
          transform={`translate(${h.x} ${h.y}) scale(1.8)`}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0], y: [0, -16] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: h.delay, ease: 'easeOut' }}
          style={{ transformBox: 'fill-box' }}
        />
      ))}
    </g>
  )
}

export function Mascot({ mood, className }: MascotProps) {
  const isCelebrating = mood === 'celebrate'

  return (
    <div className={cn('relative select-none', className)}>
      <motion.svg
        viewBox="0 0 240 240"
        className="w-full h-full overflow-visible"
        animate={
          isCelebrating
            ? { y: [0, -16, 0, -8, 0] }
            : mood === 'longBreak'
              ? { y: [0, 2, 0] }
              : { scale: [1, 1.03, 1] }
        }
        transition={
          isCelebrating
            ? { duration: 0.9, ease: 'easeInOut' }
            : { duration: mood === 'longBreak' ? 5 : 4, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {/* Ambient sparkles for focus mood */}
        {mood === 'focus' && (
          <g className="animate-sparkle" opacity={0.8}>
            <circle cx={45} cy={70} r={2.5} fill="#FFD6E0" />
            <circle cx={200} cy={60} r={2} fill="#E5D4F0" />
            <circle cx={195} cy={170} r={2.2} fill="#CCE5FF" />
          </g>
        )}

        {/* tail */}
        <motion.path
          d="M178 170 q30 4 26 -26 q-4 -18 -22 -12"
          fill={FUR}
          stroke={FUR_SHADE}
          strokeWidth={1.5}
          style={{ transformBox: 'fill-box', transformOrigin: '178px 170px' }}
          className={mood === 'idle' ? 'animate-tailwag' : ''}
        />

        {/* body */}
        <ellipse cx={120} cy={172} rx={62} ry={46} fill={FUR} />
        <ellipse cx={120} cy={188} rx={44} ry={14} fill={FUR_SHADE} opacity={0.5} />

        {/* paws */}
        <ellipse cx={92} cy={206} rx={14} ry={10} fill={FUR} stroke={FUR_SHADE} strokeWidth={1} />
        <ellipse cx={148} cy={206} rx={14} ry={10} fill={FUR} stroke={FUR_SHADE} strokeWidth={1} />

        {/* head */}
        <circle cx={120} cy={104} r={58} fill={FUR} />

        {/* ears */}
        <path d="M74 66 L64 24 L106 54 Z" fill={FUR} />
        <path d="M80 62 L74 36 L100 54 Z" fill={CREAM_EAR} />
        <path d="M166 66 L176 24 L134 54 Z" fill={FUR} />
        <path d="M160 62 L166 36 L140 54 Z" fill={CREAM_EAR} />

        {/* cheeks */}
        <circle cx={90} cy={116} r={9} fill={BLUSH} opacity={0.7} />
        <circle cx={150} cy={116} r={9} fill={BLUSH} opacity={0.7} />

        {/* face */}
        <Eyes mood={mood} />
        {/* nose */}
        <path d="M117 111 q3 -3 6 0 q-3 4 -6 0" fill="#E8899F" />
        <Mouth mood={mood} />

        {/* whiskers */}
        <g stroke={FUR_SHADE} strokeWidth={1.4} strokeLinecap="round">
          <path d="M62 108 h20" />
          <path d="M62 118 h20" />
          <path d="M158 108 h20" />
          <path d="M158 118 h20" />
        </g>

        {/* mood accessories */}
        {mood === 'focus' && (
          <>
            <Glasses />
            <Pencil />
          </>
        )}
        {mood === 'shortBreak' && <TeaCup />}
        {mood === 'longBreak' && (
          <>
            <Blanket />
            <ZzZ />
          </>
        )}
        {mood === 'celebrate' && <Hearts />}
      </motion.svg>

      <AnimatePresence>
        {isCelebrating && (
          <motion.div
            key="burst"
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
