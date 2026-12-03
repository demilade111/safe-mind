import { getInitials, getAvatarColor } from '@/shared/lib/avatar'

type AvatarProps = {
  name: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const sizeClasses = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-12 w-12 text-sm',
  lg: 'h-16 w-16 text-lg',
  xl: 'h-24 w-24 text-2xl',
}

export function Avatar({ name, size = 'lg' }: AvatarProps) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-bold shadow-sm ${sizeClasses[size]} ${getAvatarColor(name)}`}
    >
      {getInitials(name)}
    </div>
  )
}
