export function Logo() {
  return (
    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg border-2 border-accent/30">
      <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Hammer shape */}
        <rect x="25" y="15" width="12" height="50" fill="white" rx="2" />
        {/* Hammer head */}
        <rect x="15" y="8" width="30" height="15" fill="white" rx="2" />
        {/* Accent tool */}
        <path d="M 65 35 L 75 25 L 80 30 L 70 40 Z" fill="#fef3c7" opacity="0.9" />
        {/* Home accent */}
        <path
          d="M 55 55 L 65 45 L 75 55 L 75 75 L 55 75 Z"
          fill="#fef3c7"
          opacity="0.8"
          stroke="white"
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}
