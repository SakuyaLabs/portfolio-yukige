"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useAdminAuthStore } from "@/lib/admin/authStore";

const loginSchema = z.object({
  email: z.string().min(1, "メールアドレスを入力してください").email("メールアドレスの形式が正しくありません"),
  password: z.string().min(1, "パスワードを入力してください"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const inputClass =
  "font-sans-jp mt-1.5 w-full rounded-sm border border-ink-600 bg-ink px-4 py-2.5 text-sm text-paper focus:border-amber focus:outline-none";

/**
 * 管理画面ログイン（完全にモック）。入力値の実際の照合は行わず、必須項目が埋まっていれば
 * どのような文字列でもログイン扱いにする（⑦TOKIのマイページと同じモックパターン）。
 */
export default function AdminLoginPage() {
  const router = useRouter();
  const login = useAdminAuthStore((state) => state.login);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = () => {
    login();
    router.push("/admin");
  };

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="font-mincho text-2xl font-medium text-paper">スタッフ用ログイン</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5 rounded-sm border border-ink-600 bg-ink-800 p-8">
        <div>
          <label htmlFor="email" className="font-sans-jp text-sm text-paper">
            メールアドレス
          </label>
          <input id="email" type="email" autoComplete="off" className={inputClass} {...register("email")} />
          {errors.email && (
            <p role="alert" className="font-sans-jp mt-1.5 text-xs text-red-400">
              {errors.email.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="password" className="font-sans-jp text-sm text-paper">
            パスワード
          </label>
          <input id="password" type="password" autoComplete="off" className={inputClass} {...register("password")} />
          {errors.password && (
            <p role="alert" className="font-sans-jp mt-1.5 text-xs text-red-400">
              {errors.password.message}
            </p>
          )}
        </div>
        <button
          type="submit"
          className="font-sans-jp w-full rounded-sm bg-amber px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:bg-paper"
        >
          ログインする（デモ）
        </button>
        <p className="font-sans-jp text-xs leading-relaxed text-mist">
          本サイトはポートフォリオ用のデモです。入力内容が送信・保存されることはなく、任意の文字列でログインできます。
        </p>
      </form>
    </div>
  );
}
