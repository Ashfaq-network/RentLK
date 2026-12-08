import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function SmartImage({ src, alt, className = '', imgClassName = '', accent = '#12343B' }) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 120% at 20% 0%, ${accent}1f 0%, #eef0f4 58%, #e3e5e8 100%)`,
      }}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-muted/50">
          <ImageOff size={32} />
        </div>
      )}
    </div>
  )
}
