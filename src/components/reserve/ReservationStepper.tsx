const STEPS = [
  { value: 1, label: "日程・客室" },
  { value: 2, label: "プラン・お客様情報" },
  { value: 3, label: "支払い・確認" },
] as const;

/** 予約フローの進捗表示（企画書⑧「カレンダー→客室選択→プラン選択→決済」の3ステップ構成）。 */
export default function ReservationStepper({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="flex flex-wrap items-center gap-2 sm:gap-4">
      {STEPS.map((step, index) => {
        const state = step.value === current ? "current" : step.value < current ? "done" : "upcoming";

        return (
          <li key={step.value} className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-sans-jp text-xs ${
                  state === "upcoming" ? "border border-ink-600 text-mist" : "bg-amber text-ink"
                }`}
              >
                {step.value}
              </span>
              <span
                className={`font-sans-jp text-xs sm:text-sm ${state === "upcoming" ? "text-mist" : "text-paper"}`}
                aria-current={state === "current" ? "step" : undefined}
              >
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && <span aria-hidden="true" className="h-px w-6 bg-ink-600 sm:w-10" />}
          </li>
        );
      })}
    </ol>
  );
}
