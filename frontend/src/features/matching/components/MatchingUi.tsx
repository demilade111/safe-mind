import { getInitials, getAvatarColor } from './avatar.utils'

type MatchScoreRingProps = {
  score: number
  size?: number
}

export function MatchScoreRing({ score, size = 112 }: MatchScoreRingProps) {
  const stroke = 4
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#23634d"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-black tracking-tight text-[#1a1a1a]" style={{ fontSize: size * 0.24 }}>
          {score}%
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b7280]">
          Match Score
        </span>
      </div>
    </div>
  )
}

type MentorAvatarProps = {
  name: string
  size?: 'md' | 'lg' | 'xl'
}

const sizeClasses = {
  md: 'h-12 w-12 text-sm',
  lg: 'h-16 w-16 text-lg',
  xl: 'h-24 w-24 text-2xl',
}

export function MentorAvatar({ name, size = 'lg' }: MentorAvatarProps) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-bold shadow-sm ${sizeClasses[size]} ${getAvatarColor(name)}`}
    >
      {getInitials(name)}
    </div>
  )
}

export function CloseIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function SendIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="m4 10 12-5-5 5 5 5-12-5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}
