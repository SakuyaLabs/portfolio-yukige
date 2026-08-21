import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";

/** 一般ユーザー向けページ共通のHeader/Footer。管理画面（`/admin`配下）には適用しない。 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
