import type { RoomVisualMotif } from "@/lib/rooms/data";

/**
 * 客室の抽象ビジュアル。写真は使用せず、客室の特徴（山・水・灯篭・雲）を線画で表現する
 * （docs/planning.md ビジュアル素材の方針）。
 */
export default function RoomVisual({ motif, className }: { motif: RoomVisualMotif; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="var(--color-ink-800)" stroke="var(--color-ink-600)" strokeWidth="1" />

      {motif === "mountain" && (
        <g stroke="var(--color-amber)" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d="M35 135 L75 75 L100 105 L130 60 L165 135 Z" />
          <circle cx="140" cy="55" r="10" fill="var(--color-amber)" stroke="none" opacity="0.5" />
        </g>
      )}

      {motif === "water" && (
        <g stroke="var(--color-indigo-soft)" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M35 80 Q60 70 85 80 T135 80 T165 80" />
          <path d="M35 105 Q60 95 85 105 T135 105 T165 105" />
          <path d="M35 130 Q60 120 85 130 T135 130 T165 130" />
        </g>
      )}

      {motif === "lantern" && (
        <g stroke="var(--color-amber)" strokeWidth="2" fill="none" strokeLinejoin="round">
          <rect x="80" y="70" width="40" height="55" rx="18" />
          <line x1="80" y1="90" x2="120" y2="90" />
          <line x1="80" y1="108" x2="120" y2="108" />
          <line x1="100" y1="55" x2="100" y2="70" />
          <line x1="100" y1="125" x2="100" y2="140" />
        </g>
      )}

      {motif === "cloud" && (
        <g stroke="var(--color-indigo-soft)" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d="M55 115 a18 18 0 0 1 0-36 a22 22 0 0 1 42-8 a18 18 0 0 1 8 44 Z" />
          <path d="M70 130 a14 14 0 0 1 0-28 a17 17 0 0 1 32-6 a14 14 0 0 1 6 34 Z" opacity="0.5" />
        </g>
      )}
    </svg>
  );
}
