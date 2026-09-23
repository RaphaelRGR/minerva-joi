interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}

export function Logo({
  className = "",
  showWordmark = true,
  size = 28,
}: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Minimalist geometric structural 'M' with operational network nodes */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          className="fill-[#1D493B] dark:fill-[#222522]"
        />
        {/* Subtle grid lines */}
        <path
          d="M8 20H32M20 8V32"
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="2 2"
          className="text-white"
        />
        {/* Structural M network dependency paths */}
        <path
          d="M10 29V15L20 23L30 15V29"
          stroke="#F1F2EF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10 29L20 23L30 29"
          stroke="#72B596"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        {/* Network nodes */}
        <circle cx="10" cy="15" r="2.2" fill="#72B596" />
        <circle cx="20" cy="23" r="2.5" fill="#D5A54A" />
        <circle cx="30" cy="15" r="2.2" fill="#72B596" />
        <circle cx="10" cy="29" r="2.2" fill="#F1F2EF" />
        <circle cx="30" cy="29" r="2.2" fill="#F1F2EF" />
      </svg>

      {showWordmark && (
        <div className="flex flex-col">
          <span className="font-bold tracking-[0.18em] text-base leading-none text-foreground font-sans uppercase">
            Minerva
          </span>
          <span className="text-[9px] tracking-[0.24em] text-muted-foreground uppercase mt-0.5 font-mono font-medium">
            Operational Intelligence
          </span>
        </div>
      )}
    </div>
  );
}
