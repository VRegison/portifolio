import { useState } from 'react'

const PROFILE_SRC = '/profile.jpg'

export function ProfileAvatar() {
  const [useFallback, setUseFallback] = useState(false)

  if (!useFallback) {
    return (
      <img
        src={PROFILE_SRC}
        alt=""
        width={48}
        height={48}
        className="size-12 shrink-0 rounded-full border border-slate-700/80 object-cover"
        onError={() => setUseFallback(true)}
      />
    )
  }

  return (
    <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-slate-700/80 bg-gradient-to-br from-slate-800 to-slate-900 text-sm font-bold text-slate-200 shadow-inner">
      VR
    </div>
  )
}
