const AVATAR_COLORS = [
  "#0066FF",
  "#FF5E00",
  "#00BF40",
  "#6541F2",
  "#00AEFF",
  "#E846CD",
];

export function UserAvatar({
  name,
  idx,
  size = 38,
}: {
  name: string;
  idx: number;
  size?: number;
}) {
  const color = AVATAR_COLORS[idx % AVATAR_COLORS.length];
  return (
    <div
      className="rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        fontSize: size * 0.4,
      }}
    >
      {name[0]}
    </div>
  );
}
