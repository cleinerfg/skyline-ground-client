import type { CSSProperties } from "react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: 24,
  md: 44,
  lg: 64,
} as const;

const DOT_COUNT = 8;
const DOT_ANGLES = Array.from(
  { length: DOT_COUNT },
  (_, index) => (360 / DOT_COUNT) * index,
);

export function LoadingSpinner({ size = "md" }: LoadingSpinnerProps) {
  const px = sizeMap[size];
  const dotSize = Math.max(4, Math.round(px * 0.16));
  const radius = px / 2 - dotSize / 2;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Carregando"
      className="flex items-center justify-center"
    >
      <style>{`
        @keyframes orbit-drop {
          0%, 100% {
            opacity: 0.25;
            transform: translate(-50%, -50%) translateY(0px) scale(0.75);
          }
          35% {
            opacity: 1;
            transform: translate(-50%, -50%) translateY(0px) scale(1.15);
          }
          70% {
            opacity: 0.15;
            transform: translate(-50%, -50%) translateY(6px) scale(0.55);
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="relative animate-[spin_2.4s_linear_infinite]"
        style={{ width: px, height: px }}
      >
        {DOT_ANGLES.map((angle, index) => {
          const rad = (angle * Math.PI) / 180;
          const x = px / 2 + Math.cos(rad) * radius;
          const y = px / 2 + Math.sin(rad) * radius;

          const dotStyle: CSSProperties = {
            width: dotSize,
            height: dotSize,
            left: x,
            top: y,
            animation: "orbit-drop 1.2s ease-in-out infinite",
            animationDelay: `${-(index / DOT_COUNT) * 1.2}s`,
          };

          return (
            <span
              key={angle}
              style={dotStyle}
              className="absolute rounded-full bg-primary"
            />
          );
        })}
      </div>
    </div>
  );
}
