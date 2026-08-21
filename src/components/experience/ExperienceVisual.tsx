type Motif = "onsen" | "dining";

/**
 * 体験価値セクションの抽象ビジュアル。写真は使用せず、湯気（温泉）・器の輪郭（食事）を
 * 線画で表現する（docs/planning.md ビジュアル素材の方針）。
 */
export default function ExperienceVisual({ motif }: { motif: Motif }) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden="true">
      <rect x="0" y="0" width="200" height="160" rx="2" fill="var(--color-ink-800)" stroke="var(--color-ink-600)" strokeWidth="1" />

      {motif === "onsen" && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 120 Q100 100 160 120 L160 130 Q100 112 40 130 Z" fill="var(--color-indigo)" opacity="0.5" />
          <path d="M75 95 Q65 80 75 65 Q85 50 75 35" stroke="var(--color-amber)" strokeWidth="2" />
          <path d="M100 95 Q90 78 100 60 Q110 44 100 28" stroke="var(--color-amber)" strokeWidth="2" opacity="0.7" />
          <path d="M125 95 Q115 80 125 65 Q135 50 125 35" stroke="var(--color-amber)" strokeWidth="2" />
        </g>
      )}

      {motif === "dining" && (
        <g fill="none" stroke="var(--color-amber)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="70" cy="90" r="30" />
          <circle cx="130" cy="70" r="18" stroke="var(--color-indigo-soft)" />
          <line x1="70" y1="60" x2="70" y2="45" />
          <line x1="55" y1="65" x2="48" y2="52" />
        </g>
      )}
    </svg>
  );
}
