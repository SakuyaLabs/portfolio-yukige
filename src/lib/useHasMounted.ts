import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

/**
 * クライアントでのマウント完了を検知するフック。Zustandの`persist`（localStorage）を
 * SSRと組み合わせる際のハイドレーション不一致を避けるために使う。`useEffect`+`setState`
 * ではなく`useSyncExternalStore`を使うことで、effect内での同期的なsetStateによる
 * カスケードレンダリングを避ける（react-hooks/set-state-in-effect対応、⑦TOKIで確立したパターン）。
 */
export function useHasMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
