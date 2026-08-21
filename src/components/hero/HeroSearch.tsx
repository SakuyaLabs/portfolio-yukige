"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

const searchSchema = z
  .object({
    checkIn: z.string().min(1, "チェックイン日を選択してください"),
    checkOut: z.string().min(1, "チェックアウト日を選択してください"),
    guests: z.coerce.number().min(1).max(8),
  })
  .refine((data) => data.checkOut > data.checkIn, {
    message: "チェックアウト日はチェックイン日より後の日付を選択してください",
    path: ["checkOut"],
  });

// z.coerce.number()を含むスキーマはinput/output型が異なる（guestsがunknown→number）ため、
// useFormの3つ目の型引数（変換後の型）をhandleSubmitのコールバックに渡す。
type SearchFormInput = z.input<typeof searchSchema>;
type SearchFormOutput = z.output<typeof searchSchema>;

function toDateInputValue(date: Date): string {
  return date.toISOString().slice(0, 10);
}

const today = new Date();
const defaultCheckIn = new Date(today);
defaultCheckIn.setDate(today.getDate() + 1);
const defaultCheckOut = new Date(today);
defaultCheckOut.setDate(today.getDate() + 2);

/**
 * TOPページの簡易空室検索。日付・人数を入力し`/reserve`へ引き継ぐ
 * （企画書⑧「世界観訴求＋簡易空室検索（日付・人数）をファーストビューに設置」）。
 */
export default function HeroSearch() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchFormInput, unknown, SearchFormOutput>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      checkIn: toDateInputValue(defaultCheckIn),
      checkOut: toDateInputValue(defaultCheckOut),
      guests: 2,
    },
  });

  const onSubmit = (values: SearchFormOutput) => {
    const params = new URLSearchParams({
      checkIn: values.checkIn,
      checkOut: values.checkOut,
      guests: String(values.guests),
    });
    router.push(`/reserve?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mt-10 flex flex-col gap-4 rounded-sm border border-ink-600 bg-ink-800/80 p-5 backdrop-blur-sm sm:flex-row sm:items-end sm:gap-3"
    >
      <div className="flex-1">
        <label htmlFor="checkIn" className="font-sans-jp text-xs text-mist">
          チェックイン
        </label>
        <input
          id="checkIn"
          type="date"
          className="font-sans-jp mt-1.5 w-full rounded-sm border border-ink-600 bg-ink px-3 py-2.5 text-sm text-paper focus:border-amber focus:outline-none"
          {...register("checkIn")}
        />
      </div>
      <div className="flex-1">
        <label htmlFor="checkOut" className="font-sans-jp text-xs text-mist">
          チェックアウト
        </label>
        <input
          id="checkOut"
          type="date"
          className="font-sans-jp mt-1.5 w-full rounded-sm border border-ink-600 bg-ink px-3 py-2.5 text-sm text-paper focus:border-amber focus:outline-none"
          {...register("checkOut")}
        />
      </div>
      <div>
        <label htmlFor="guests" className="font-sans-jp text-xs text-mist">
          人数
        </label>
        <select
          id="guests"
          className="font-sans-jp mt-1.5 w-full rounded-sm border border-ink-600 bg-ink px-3 py-2.5 text-sm text-paper focus:border-amber focus:outline-none sm:w-20"
          {...register("guests")}
        >
          {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n}名
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="font-sans-jp rounded-sm bg-amber px-7 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper"
      >
        空室を探す
      </button>
      {(errors.checkIn || errors.checkOut) && (
        <p role="alert" className="font-sans-jp basis-full text-xs text-red-400">
          {errors.checkIn?.message ?? errors.checkOut?.message}
        </p>
      )}
    </form>
  );
}
