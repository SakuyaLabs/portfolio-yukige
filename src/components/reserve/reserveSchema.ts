import { z } from "zod";

/** お客様情報フォームのバリデーションスキーマ（④・⑥・⑦のフォームと同じRHF+Zod構成）。 */
export const guestSchema = z.object({
  name: z.string().min(1, "お名前を入力してください"),
  email: z.string().min(1, "メールアドレスを入力してください").email("メールアドレスの形式が正しくありません"),
  phone: z.string().min(1, "電話番号を入力してください"),
});

export type GuestFormValues = z.infer<typeof guestSchema>;

export type PaymentMethod = "credit" | "onsite";

export const PAYMENT_METHODS: { value: PaymentMethod; label: string; description: string }[] = [
  { value: "credit", label: "クレジットカード（デモ）", description: "実際のカード情報の入力・課金は発生しません。" },
  { value: "onsite", label: "現地決済", description: "チェックイン時にフロントでお支払いください（デモのため実際の宿泊はありません）。" },
];
