/**
 * Heroセクションの背景ビジュアル。写真は使わず、山並みのシルエットと雪片・湯気の輪郭線で
 * 雪解けの温泉旅館の世界観を表現する（docs/planning.md ビジュアル素材の方針）。
 * feTurbulence等の重いSVGフィルターは使わず、パスとグラデーションのみで構成し、
 * パフォーマンスに配慮する（①NAGI Phase 5の反省点）。
 */
export default function HeroVisual() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-ink">
      {/* 琥珀の灯りと藍のグロー */}
      <div className="absolute top-1/3 right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-amber/10 blur-3xl" />
      <div className="absolute bottom-[-6rem] left-[-4rem] h-80 w-80 rounded-full bg-indigo/15 blur-3xl" />

      {/* 山並みのシルエット */}
      <svg className="absolute inset-x-0 bottom-0 h-1/2 w-full opacity-60" viewBox="0 0 800 240" preserveAspectRatio="none">
        <path
          d="M0 240 L0 160 L120 90 L220 150 L320 60 L420 140 L520 40 L620 130 L720 80 L800 160 L800 240 Z"
          fill="var(--color-ink-800)"
        />
        <path
          d="M0 240 L0 190 L140 130 L260 180 L380 110 L500 175 L620 120 L720 170 L800 150 L800 240 Z"
          fill="var(--color-ink-600)"
          opacity="0.6"
        />
      </svg>

      {/* 雪片を思わせる小さな点 */}
      <svg className="absolute inset-0 h-full w-full opacity-40" preserveAspectRatio="none">
        <circle cx="12%" cy="20%" r="1.5" fill="var(--color-paper)" />
        <circle cx="28%" cy="12%" r="1" fill="var(--color-paper)" />
        <circle cx="42%" cy="28%" r="1.5" fill="var(--color-paper)" />
        <circle cx="65%" cy="16%" r="1" fill="var(--color-paper)" />
        <circle cx="78%" cy="30%" r="1.5" fill="var(--color-paper)" />
        <circle cx="88%" cy="14%" r="1" fill="var(--color-paper)" />
        <circle cx="20%" cy="42%" r="1" fill="var(--color-paper)" />
        <circle cx="55%" cy="8%" r="1" fill="var(--color-paper)" />
      </svg>
    </div>
  );
}
