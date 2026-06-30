// A small SVG ring that fills as tasks get completed.
// It's the one piece of visual delight in the header.
export default function ProgressRing({ done, total, size = 64 }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  const stroke = 6;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <svg
      className="ring"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`${pct}% complete`}
    >
      <circle
        className="ring-track"
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        strokeWidth={stroke}
      />
      <circle
        className="ring-value"
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        strokeWidth={stroke}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        className="ring-label"
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        fontSize="0.85rem"
      >
        {pct}%
      </text>
    </svg>
  );
}
