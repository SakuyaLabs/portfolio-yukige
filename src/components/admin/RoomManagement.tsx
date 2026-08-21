"use client";

import { useEffect, useState } from "react";
import { useRoomOverridesStore } from "@/lib/admin/roomOverridesStore";
import { useHasMounted } from "@/lib/useHasMounted";
import type { Room } from "@/lib/rooms/data";

function RoomRow({ room }: { room: Room }) {
  const override = useRoomOverridesStore((state) => state.overrides[room.slug]);
  const setOverride = useRoomOverridesStore((state) => state.setOverride);

  const [basePrice, setBasePrice] = useState(override?.basePrice ?? room.basePrice);
  const [totalUnits, setTotalUnits] = useState(override?.totalUnits ?? room.totalUnits);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [saved]);

  const handleSave = () => {
    setOverride(room.slug, { basePrice, totalUnits });
    setSaved(true);
  };

  return (
    <div className="grid grid-cols-1 gap-4 border-t border-ink-600 py-5 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_10rem_8rem_auto] sm:items-end">
      <div>
        <p className="font-mincho text-base text-paper">{room.name}</p>
        <p className="font-sans-jp mt-1 text-xs text-mist">定員{room.capacity}名</p>
      </div>
      <div>
        <label htmlFor={`price-${room.slug}`} className="font-sans-jp text-xs text-mist">
          料金（円/泊）
        </label>
        <input
          id={`price-${room.slug}`}
          type="number"
          min={0}
          step={1000}
          value={basePrice}
          onChange={(event) => setBasePrice(Number(event.target.value))}
          className="font-sans-jp mt-1.5 w-full rounded-sm border border-ink-600 bg-ink px-3 py-2 text-sm text-paper focus:border-amber focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor={`units-${room.slug}`} className="font-sans-jp text-xs text-mist">
          室数
        </label>
        <input
          id={`units-${room.slug}`}
          type="number"
          min={0}
          value={totalUnits}
          onChange={(event) => setTotalUnits(Number(event.target.value))}
          className="font-sans-jp mt-1.5 w-full rounded-sm border border-ink-600 bg-ink px-3 py-2 text-sm text-paper focus:border-amber focus:outline-none"
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleSave}
          className="font-sans-jp rounded-sm bg-amber px-4 py-2 text-xs font-medium text-ink transition-colors duration-300 hover:bg-paper"
        >
          保存
        </button>
        <span aria-live="polite" className="font-sans-jp text-xs text-amber">
          {saved ? "保存しました" : ""}
        </span>
      </div>
    </div>
  );
}

/**
 * 客室ごとの料金・在庫（残室数）設定（企画書⑧「客室ごとの料金・在庫（残室数）設定」）。
 * `useRoomOverridesStore`（localStorage永続化）に保存する。
 */
export default function RoomManagement({ rooms }: { rooms: Room[] }) {
  const mounted = useHasMounted();

  if (!mounted) return null;

  return (
    <div>
      <h1 className="font-mincho text-2xl font-medium text-paper">客室管理</h1>
      <p className="font-sans-jp mt-2 text-sm text-mist">
        客室ごとの料金・室数（総室数）を編集できます。この管理画面上の表示にのみ反映されます。
      </p>

      <div className="mt-8 rounded-sm border border-ink-600 bg-ink-800 px-5">
        {rooms.map((room) => (
          <RoomRow key={room.slug} room={room} />
        ))}
      </div>
    </div>
  );
}
