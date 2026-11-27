import { Camera, Wrench, Tent, Speaker, PartyPopper, Zap } from 'lucide-react'

const map = { Camera, Wrench, Tent, Speaker, PartyPopper, Zap }

export default function CategoryIcon({ name, ...props }) {
  const Icon = map[name] || Camera
  return <Icon {...props} />
}
