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
