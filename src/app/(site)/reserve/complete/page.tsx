"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

type LastReservation = {
  reservationNumber: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  total: number;
  name?: string;
};

function subscribe() {
  return () => {};
}

/**
 * `/reserve`の予約確定時にsessionStorageへ書き込んだ最後の予約内容を読み取る。
 * ハイドレーション不一致を避けるため`useSyncExternalStore`を使う（⑦TOKI `/checkout/complete`
 * と同じパターン）。
 */
function getLastReservationSnapshot(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem("yukige-last-reservation");
}

export default function ReserveCompletePage() {
  const raw = useSyncExternalStore(subscribe, getLastReservationSnapshot, () => null);
  const reservation: LastReservation | null = raw ? JSON.parse(raw) : null;

  return (
    <main className="flex flex-1 flex-col bg-ink py-section-mobile lg:py-section">
      <div className="mx-auto w-full max-w-2xl px-6 text-center sm:px-12 lg:px-20">
        {reservation ? (
          <>
            <p className="font-sans-jp text-sm tracking-[0.2em] text-amber uppercase">Thank You</p>
            <h1 className="font-mincho mt-4 text-3xl leading-[1.6] font-medium text-paper sm:text-4xl">
              ご予約ありがとうございます{reservation.name ? `、${reservation.name}様` : ""}
            </h1>
            <p className="font-sans-jp mt-6 text-sm leading-loose text-mist sm:text-base">
              予約番号 <span className="font-medium text-paper">{reservation.reservationNumber}</span> を承りました。
              <br />
              {reservation.roomName} ／ {reservation.checkIn} 〜 {reservation.checkOut}（{reservation.nights}泊）
              <br />
              合計 ¥{reservation.total.toLocaleString()}
            </p>

            <div className="mt-8 rounded-sm border border-ink-600 bg-ink-800 p-5 text-left">
              <p className="font-sans-jp text-xs leading-relaxed text-mist">
                本サイトはSakuyaLabsによるポートフォリオ用のConcept
                Project（架空案件）です。この予約はデモであり、実際の課金・宿泊・確認メールの送信は一切発生しません。
              </p>
            </div>

            <Link
              href="/"
              className="font-sans-jp mt-10 inline-flex items-center rounded-sm bg-amber px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper"
            >
              TOPに戻る
            </Link>
          </>
        ) : (
          <>
            <h1 className="font-mincho mt-4 text-3xl leading-[1.6] font-medium text-paper sm:text-4xl">
              予約情報が見つかりません
            </h1>
            <p className="font-sans-jp mt-6 text-sm leading-loose text-mist">
              このページには予約手続きの完了後にのみアクセスできます。
            </p>
            <Link
              href="/reserve"
              className="font-sans-jp mt-8 inline-flex items-center rounded-sm bg-amber px-7 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper"
            >
              予約ページへ
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
