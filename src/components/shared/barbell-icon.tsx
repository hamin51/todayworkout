export function BarbellIcon({
  size = 22,
  color = "currentColor",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 0.5}
      viewBox="0 0 44 22"
      fill="none"
      style={{ display: "block", color, flexShrink: 0 }}
    >
      <rect x="14" y="9.5" width="16" height="3" rx="1.5" fill="currentColor" />
      <rect x="6" y="3" width="4.5" height="16" rx="1.6" fill="currentColor" />
      <rect x="10.5" y="6" width="3.5" height="10" rx="1.4" fill="currentColor" />
      <rect x="33.5" y="3" width="4.5" height="16" rx="1.6" fill="currentColor" />
      <rect x="30" y="6" width="3.5" height="10" rx="1.4" fill="currentColor" />
      <rect x="1.5" y="7" width="3" height="8" rx="1.3" fill="currentColor" />
      <rect x="39.5" y="7" width="3" height="8" rx="1.3" fill="currentColor" />
    </svg>
  );
}
