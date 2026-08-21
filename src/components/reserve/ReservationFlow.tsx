"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import type { Plan } from "@/lib/plans/data";
import { isRoomAvailable } from "@/lib/reservations/conflict";
import { SEED_RESERVATIONS } from "@/lib/reservations/seed";
import { getAllReservations, useReservationStore } from "@/lib/reservations/store";
import { generateReservationNumber, nightsBetween } from "@/lib/reservations/utils";
import type { Room } from "@/lib/rooms/data";
import { useHasMounted } from "@/lib/useHasMounted";
import AvailabilityCalendar from "./AvailabilityCalendar";
import { guestSchema, PAYMENT_METHODS, type GuestFormValues, type PaymentMethod } from "./reserveSchema";
import ReservationStepper from "./ReservationStepper";

const inputClass =
  "font-sans-jp mt-1.5 w-full rounded-sm border border-ink-600 bg-ink px-4 py-2.5 text-sm text-paper placeholder:text-mist/50 focus:border-amber focus:outline-none";

type Props = {
  rooms: Room[];
  plans: Plan[];
  initialCheckIn: string;
  initialCheckOut: string;
  initialGuests: number;
  initialRoomSlug?: string;
};

/**
 * 予約フロー本体。カレンダーで空室状況を可視化→客室選択→プラン選択→決済という一連のフローを
 * 3ステップにまとめて実装する（企画書⑧「予約：カレンダーで空室状況を可視化 → 客室選択 →
 * プラン選択 → 決済という一連のフローを実装」）。同一客室・同一日程の二重予約防止は
 * `isRoomAvailable`（`src/lib/reservations/conflict.ts`）で判定する。
 */
export default function ReservationFlow({ rooms, plans, initialCheckIn, initialCheckOut, initialGuests, initialRoomSlug }: Props) {
  const router = useRouter();
  const userReservations = useReservationStore((state) => state.reservations);
  const addReservation = useReservationStore((state) => state.addReservation);
  const mounted = useHasMounted();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [roomSlug, setRoomSlug] = useState<string | undefined>(initialRoomSlug);
  const [planSlug, setPlanSlug] = useState<string | undefined>(undefined);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("credit");
  const [guestValues, setGuestValues] = useState<GuestFormValues | null>(null);
  const [step1Error, setStep1Error] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GuestFormValues>({
    resolver: zodResolver(guestSchema),
    defaultValues: guestValues ?? undefined,
  });

  // Zustandのpersistミドルウェアはブラウザではストア生成時に同期的にlocalStorageから
  // 復元するため、マウント前(SSR/ハイドレーション一致パス)はSEED_RESERVATIONSのみを使う
  // 安全なデフォルトで計算する。フォーム全体を`mounted`でnull化すると、カレンダー・客室選択を
  // 含む大きなコンテンツが遅れて出現しCLSが悪化するため、ここだけを条件分岐させる
  // （Phase 5のLighthouse計測で発覚。CLS 0.467→大幅改善）。
  const allReservations = useMemo(
    () => (mounted ? getAllReservations(userReservations) : SEED_RESERVATIONS),
    [mounted, userReservations],
  );

  const eligibleRooms = rooms.filter((room) => room.capacity >= guests);
  const selectedRoom = rooms.find((room) => room.slug === roomSlug);
  const selectedPlan = plans.find((plan) => plan.slug === planSlug);
  const nights = nightsBetween(checkIn, checkOut);
  const roomTotal = selectedRoom ? selectedRoom.basePrice * nights : 0;
  const planTotal = selectedPlan ? selectedPlan.priceModifier * nights : 0;
  const total = roomTotal + planTotal;

  const handleSelectDate = (date: string) => {
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(date);
      setCheckOut("");
    } else if (date > checkIn) {
      setCheckOut(date);
    } else {
      setCheckIn(date);
      setCheckOut("");
    }
    // 日程を変え直した場合、選択済みの客室がその日程で空いているとは限らないため選び直しにする
    setRoomSlug(undefined);
  };

  const goToStep2 = () => {
    if (!checkIn || !checkOut || checkIn >= checkOut) {
      setStep1Error("チェックイン・チェックアウト日を選択してください");
      return;
    }
    if (!roomSlug) {
      setStep1Error("客室を選択してください");
      return;
    }
    setStep1Error(null);
    setStep(2);
  };

  const goToStep3 = (values: GuestFormValues) => {
    if (!planSlug) return;
    setGuestValues(values);
    setStep(3);
  };

  const confirmReservation = () => {
    if (!selectedRoom || !selectedPlan || !guestValues) return;
    // 確定直前に最終チェック(同一客室・同一日程の二重予約防止)。
    if (!isRoomAvailable(selectedRoom.slug, selectedRoom.totalUnits, checkIn, checkOut, allReservations)) {
      setStep1Error("選択された客室は、その日程で満室になりました。日程・客室を選び直してください。");
      setStep(1);
      return;
    }

    const reservationNumber = generateReservationNumber();
    addReservation({
      id: reservationNumber,
      reservationNumber,
      roomSlug: selectedRoom.slug,
      planSlug: selectedPlan.slug,
      checkIn,
      checkOut,
      guests,
      guestName: guestValues.name,
      guestEmail: guestValues.email,
      guestPhone: guestValues.phone,
      paymentMethod,
      status: "confirmed",
      totalPrice: total,
      createdAt: new Date().toISOString(),
    });

    sessionStorage.setItem(
      "yukige-last-reservation",
      JSON.stringify({
        reservationNumber,
        roomName: selectedRoom.name,
        checkIn,
        checkOut,
        nights,
        total,
        name: guestValues.name,
      }),
    );
    router.push("/reserve/complete");
  };

  return (
    <div className="mt-10">
      <ReservationStepper current={step} />

      {step === 1 && (
        <div className="mt-10">
          <div className="flex flex-wrap items-end gap-4">
            <div>
              <label htmlFor="checkIn" className="font-sans-jp text-xs text-mist">
                チェックイン
              </label>
              <input
                id="checkIn"
                type="date"
                value={checkIn}
                onChange={(event) => {
                  setCheckIn(event.target.value);
                  setRoomSlug(undefined);
                }}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="checkOut" className="font-sans-jp text-xs text-mist">
                チェックアウト
              </label>
              <input
                id="checkOut"
                type="date"
                value={checkOut}
                onChange={(event) => {
                  setCheckOut(event.target.value);
                  setRoomSlug(undefined);
                }}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="guests" className="font-sans-jp text-xs text-mist">
                人数
              </label>
              <select
                id="guests"
                value={guests}
                onChange={(event) => {
                  setGuests(Number(event.target.value));
                  setRoomSlug(undefined);
                }}
                className={`${inputClass} w-20`}
              >
                {Array.from({ length: 4 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n}名
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-8 rounded-sm border border-ink-600 bg-ink-800 p-5">
            <AvailabilityCalendar
              rooms={rooms}
              reservations={allReservations}
              checkIn={checkIn}
              checkOut={checkOut}
              onSelectDate={handleSelectDate}
            />
          </div>

          <div className="mt-10">
            <h2 className="font-mincho text-lg font-medium text-paper">客室を選択</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {eligibleRooms.map((room) => {
                const available =
                  checkIn && checkOut && checkIn < checkOut
                    ? isRoomAvailable(room.slug, room.totalUnits, checkIn, checkOut, allReservations)
                    : true;
                const selected = roomSlug === room.slug;

                return (
                  <button
                    key={room.slug}
                    type="button"
                    disabled={!available}
                    aria-pressed={selected}
                    onClick={() => setRoomSlug(room.slug)}
                    className={`font-sans-jp flex flex-col items-start rounded-sm border p-4 text-left text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                      selected ? "border-amber bg-amber/10" : "border-ink-600 hover:border-amber"
                    }`}
                  >
                    <span className="font-mincho text-base text-paper">{room.name}</span>
                    <span className="mt-1 text-xs text-mist">定員{room.capacity}名 ／ ¥{room.basePrice.toLocaleString()}〜 / 泊</span>
                    <span className={`mt-2 text-xs ${available ? "text-amber" : "text-red-400"}`}>
                      {available ? "予約可能" : "この日程は満室です"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {step1Error && (
            <p role="alert" className="font-sans-jp mt-4 text-sm text-red-400">
              {step1Error}
            </p>
          )}

          <button
            type="button"
            onClick={goToStep2}
            className="font-sans-jp mt-8 inline-flex items-center rounded-sm bg-amber px-7 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper"
          >
            プラン選択へ進む
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="mt-10">
          <h2 className="font-mincho text-lg font-medium text-paper">プランを選択</h2>
          <div role="radiogroup" aria-label="プランを選択してください" className="mt-4 space-y-3">
            {plans.map((plan) => (
              <label
                key={plan.slug}
                className={`font-sans-jp flex cursor-pointer items-start gap-3 rounded-sm border p-4 text-sm transition-colors ${
                  planSlug === plan.slug ? "border-amber bg-amber/10" : "border-ink-600 hover:border-amber"
                }`}
              >
                <input
                  type="radio"
                  name="plan"
                  value={plan.slug}
                  checked={planSlug === plan.slug}
                  onChange={() => setPlanSlug(plan.slug)}
                  className="mt-0.5 accent-amber"
                />
                <span>
                  <span className="flex items-baseline gap-2">
                    <span className="font-medium text-paper">{plan.name}</span>
                    <span className="text-xs text-mist">
                      {plan.priceModifier > 0 ? `+¥${plan.priceModifier.toLocaleString()} / 泊` : "追加料金なし"}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs text-mist">{plan.description}</span>
                </span>
              </label>
            ))}
          </div>

          <form onSubmit={handleSubmit(goToStep3)} noValidate className="mt-8 space-y-5">
            <h2 className="font-mincho text-lg font-medium text-paper">お客様情報</h2>

            <div>
              <label htmlFor="name" className="font-sans-jp text-sm text-paper">
                お名前 <span className="text-amber">必須</span>
              </label>
              <input id="name" type="text" autoComplete="name" className={inputClass} {...register("name")} />
              {errors.name && (
                <p role="alert" className="font-sans-jp mt-1.5 text-xs text-red-400">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="font-sans-jp text-sm text-paper">
                メールアドレス <span className="text-amber">必須</span>
              </label>
              <input id="email" type="email" autoComplete="email" className={inputClass} {...register("email")} />
              {errors.email && (
                <p role="alert" className="font-sans-jp mt-1.5 text-xs text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="font-sans-jp text-sm text-paper">
                電話番号 <span className="text-amber">必須</span>
              </label>
              <input id="phone" type="tel" autoComplete="tel" className={inputClass} {...register("phone")} />
              {errors.phone && (
                <p role="alert" className="font-sans-jp mt-1.5 text-xs text-red-400">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {!planSlug && (
              <p role="alert" className="font-sans-jp text-sm text-red-400">
                プランを選択してください
              </p>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="font-sans-jp inline-flex items-center rounded-sm border border-ink-600 px-6 py-3 text-sm text-paper transition-colors hover:border-amber hover:text-amber"
              >
                日程・客室に戻る
              </button>
              <button
                type="submit"
                disabled={!planSlug}
                className="font-sans-jp inline-flex items-center rounded-sm bg-amber px-7 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40"
              >
                支払い・確認へ進む
              </button>
            </div>
          </form>
        </div>
      )}

      {step === 3 && selectedRoom && selectedPlan && guestValues && (
        <div className="mt-10">
          <h2 className="font-mincho text-lg font-medium text-paper">お支払い方法</h2>
          <fieldset className="mt-4 space-y-3">
            <legend className="sr-only">支払い方法を選択してください</legend>
            {PAYMENT_METHODS.map((method) => (
              <label
                key={method.value}
                className={`font-sans-jp flex cursor-pointer items-start gap-3 rounded-sm border p-4 text-sm transition-colors ${
                  paymentMethod === method.value ? "border-amber bg-amber/10" : "border-ink-600 hover:border-amber"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.value}
                  checked={paymentMethod === method.value}
                  onChange={() => setPaymentMethod(method.value)}
                  className="mt-0.5 accent-amber"
                />
                <span>
                  <span className="block font-medium text-paper">{method.label}</span>
                  <span className="mt-1 block text-xs text-mist">{method.description}</span>
                </span>
              </label>
            ))}
          </fieldset>

          <div className="mt-8">
            <h2 className="font-mincho text-lg font-medium text-paper">ご予約内容の確認</h2>
            <div className="mt-4 space-y-5 rounded-sm border border-ink-600 bg-ink-800 p-5">
              <div>
                <h3 className="font-sans-jp text-sm font-medium text-paper">客室・日程</h3>
                <p className="font-sans-jp mt-2 text-sm leading-relaxed text-mist">
                  {selectedRoom.name}
                  <br />
                  {checkIn} 〜 {checkOut}（{nights}泊） ／ {guests}名
                </p>
              </div>
              <div>
                <h3 className="font-sans-jp text-sm font-medium text-paper">プラン</h3>
                <p className="font-sans-jp mt-2 text-sm text-mist">{selectedPlan.name}</p>
              </div>
              <div>
                <h3 className="font-sans-jp text-sm font-medium text-paper">お客様情報</h3>
                <p className="font-sans-jp mt-2 text-sm leading-relaxed text-mist">
                  {guestValues.name} 様
                  <br />
                  {guestValues.email} ／ {guestValues.phone}
                </p>
              </div>
              <div>
                <h3 className="font-sans-jp text-sm font-medium text-paper">お支払い方法</h3>
                <p className="font-sans-jp mt-2 text-sm text-mist">
                  {PAYMENT_METHODS.find((m) => m.value === paymentMethod)?.label}
                </p>
              </div>

              {/* dt/ddはdivでラップせずdl直下に置く（①NAGI Phase 5の反省点） */}
              <dl className="font-sans-jp grid grid-cols-[1fr_auto] gap-y-2 border-t border-ink-600 pt-4 text-sm text-mist">
                <dt>
                  客室料金（¥{selectedRoom.basePrice.toLocaleString()} × {nights}泊）
                </dt>
                <dd className="text-right">¥{roomTotal.toLocaleString()}</dd>
                <dt>
                  プラン料金（¥{selectedPlan.priceModifier.toLocaleString()} × {nights}泊）
                </dt>
                <dd className="text-right">¥{planTotal.toLocaleString()}</dd>
              </dl>
              <div className="flex items-baseline justify-between border-t border-ink-600 pt-4">
                <span className="font-sans-jp text-sm text-paper">合計</span>
                <span className="font-sans-jp text-xl font-medium text-amber">¥{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-6 rounded-sm border border-ink-600 bg-ink-800 p-5">
              <p className="font-sans-jp text-xs leading-relaxed text-mist">
                本サイトはSakuyaLabsによるポートフォリオ用のConcept
                Project（架空案件）です。この予約はデモであり、実際の課金・宿泊は一切発生しません。
              </p>
            </div>

            {step1Error && (
              <p role="alert" className="font-sans-jp mt-4 text-sm text-red-400">
                {step1Error}
              </p>
            )}

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="font-sans-jp inline-flex items-center rounded-sm border border-ink-600 px-6 py-3 text-sm text-paper transition-colors hover:border-amber hover:text-amber"
              >
                プラン・お客様情報に戻る
              </button>
              <button
                type="button"
                onClick={confirmReservation}
                className="font-sans-jp inline-flex items-center rounded-sm bg-amber px-7 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper"
              >
                この内容で予約する（デモ）
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
