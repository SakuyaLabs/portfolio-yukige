import type { Metadata } from "next";
import { Zen_Old_Mincho, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const zenOldMincho = Zen_Old_Mincho({
  variable: "--font-zen-old-mincho-google",
  weight: ["400", "500", "600", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yukige.sakuyalabs.com"),
  alternates: { canonical: "/" },
  title: {
    default: "雪解-Yukige- | 温泉旅館",
    template: "%s | 雪解-Yukige-",
  },
  description: "客室数8室、一棟貸しに近いラグジュアリー路線の温泉旅館「雪解-Yukige-」。静けさと特別な時間をお届けします。",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "雪解-Yukige-",
    description: "客室数8室、一棟貸しに近いラグジュアリー路線の温泉旅館。",
    siteName: "雪解-Yukige-",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "雪解-Yukige-",
    description: "客室数8室、一棟貸しに近いラグジュアリー路線の温泉旅館。",
  },
};

/**
 * ルートレイアウト。フォント・メタデータ・html/bodyの骨格のみを担う。
 * 一般ユーザー向けページのHeader/Footerは`(site)/layout.tsx`、管理画面の独自ヘッダーは
 * `admin/layout.tsx`が担当し、フロントと管理画面を明確に切り分ける（docs/planning.md IA）。
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ja"
      className={`${zenOldMincho.variable} ${notoSansJP.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-paper">{children}</body>
    </html>
  );
}
