const avatarColors = [
  'bg-[#23634d] text-white',
  'bg-[#3d7a62] text-white',
  'bg-[#5c8f79] text-white',
  'bg-[#1f4f3f] text-white',
  'bg-[#2f6b55] text-white',
]

export function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function getAvatarColor(name: string) {
  const index = name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)
  return avatarColors[index % avatarColors.length]
}
