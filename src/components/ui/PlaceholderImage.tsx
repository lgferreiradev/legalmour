interface PlaceholderImageProps {
  name: string;
  role: string;
  className?: string;
}

function PlaceholderImage({ name, role, className }: PlaceholderImageProps) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center ${className ?? ""}`}
      style={{
        background: "linear-gradient(170deg, #F5F2EC 0%, #E8E4DC 40%, #D4CFC6 100%)",
      }}
    >
      {/* Silhouette circle */}
      <div
        className="relative mb-4 flex items-center justify-center"
        style={{ width: "35%", aspectRatio: "1" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="48" fill="none" stroke="#8B1A2B" strokeWidth="0.8" opacity="0.4" />
          <circle cx="50" cy="35" r="16" fill="#C9C5BD" />
          <ellipse cx="50" cy="75" rx="26" ry="20" fill="#C9C5BD" />
        </svg>
        <span
          className="absolute inset-0 flex items-center justify-center font-display text-2xl md:text-3xl font-semibold"
          style={{ color: "#8B1A2B", paddingBottom: "12%" }}
        >
          {initials}
        </span>
      </div>

      {/* Name */}
      <span
        className="font-display italic text-base md:text-lg text-center px-4"
        style={{ color: "#1F1F22" }}
      >
        {name}
      </span>

      {/* Role */}
      <span
        className="font-title uppercase text-[0.6rem] tracking-[0.15em] mt-1 text-center px-4"
        style={{ color: "#8E8A82" }}
      >
        {role}
      </span>

      {/* Mockup label */}
      <div
        className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full"
        style={{
          background: "rgba(139, 26, 43, 0.1)",
          border: "1px solid rgba(139, 26, 43, 0.25)",
        }}
      >
        <span
          className="font-title uppercase text-[0.55rem] tracking-[0.18em]"
          style={{ color: "#8B1A2B" }}
        >
          Foto em breve
        </span>
      </div>
    </div>
  );
}

export { PlaceholderImage };
