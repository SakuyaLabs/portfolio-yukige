/**
 * 日付ユーティリティ。`Date.prototype.toISOString()`はUTC基準で文字列化するため、
 * ローカルタイムゾーンがUTCから離れているほど（特にJSTのようなUTC+の地域で）
 * 「ローカルの真夜中で構築したDate」を`toISOString().slice(0,10)`で文字列化すると
 * 前日の日付になってしまうバグを引き起こす（カレンダーの日付セルが実際の日付より
 * 1日前として扱われる、等）。ここでは常にローカルの年月日を直接読み取って文字列化する。
 */
export function formatDateLocal(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * "YYYY-MM-DD"文字列に日数を加算し、結果を"YYYY-MM-DD"で返す。UTCベースで一貫して計算し、
 * ローカルタイムゾーンのgetDate/setDateとUTC基準のnew Date(dateString)を混在させない
 * （タイムゾーンによって結果がずれるバグを避けるため）。
 */
export function addDays(dateStr: string, days: number): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  utcDate.setUTCDate(utcDate.getUTCDate() + days);
  const y = utcDate.getUTCFullYear();
  const m = String(utcDate.getUTCMonth() + 1).padStart(2, "0");
  const d = String(utcDate.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
