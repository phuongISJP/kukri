interface ArcProgressProps {
  value: number; // 0 - 100
  className?: string;
  subtitle?: string;
}

export function ArcProgress({ value, className, subtitle }: ArcProgressProps) {
  const radius = 90;
  const stroke = 22;
  const circumference = Math.PI * radius;
  const progress = (value / 100) * circumference;

  const safeText =
    subtitle && subtitle.length > 14 ? subtitle.slice(0, 12) + "..." : subtitle;

  return (
    <svg viewBox="0 0 220 140" className={`w-full h-full ${className}`}>
      <defs>
        {/* Diagonal stripe pattern */}
        <pattern
          id="diagonal"
          patternUnits="userSpaceOnUse"
          width="6"
          height="6"
          patternTransform="rotate(45)"
        >
          <line x1="0" y="0" x2="0" y2="6" stroke="#9ca3af" strokeWidth="2" />
        </pattern>
      </defs>

      {/* Background */}
      <path
        d="M20 110 A90 90 0 0 1 200 110"
        stroke="url(#diagonal)"
        strokeWidth={stroke}
        fill="none"
        strokeLinecap="round"
      />

      {/* Progress */}
      <path
        d="M20 110 A90 90 0 0 1 200 110"
        stroke="#1f7a4f"
        strokeWidth={stroke}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={circumference - progress}
        strokeLinecap="round"
      />

      {/* Text */}
      <text
        x="110"
        y="95"
        textAnchor="middle"
        className="fill-foreground text-3xl font-bold"
      >
        {value}%
      </text>

      <text
        x="110"
        y="115"
        textAnchor="middle"
        className="fill-muted-foreground text-xs"
      >
        {safeText || "Done Items"}
      </text>
    </svg>
  );
}
