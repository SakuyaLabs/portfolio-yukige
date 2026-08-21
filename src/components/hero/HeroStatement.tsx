"use client";

import { motion, useReducedMotion } from "framer-motion";
import HeroSearch from "./HeroSearch";

const EASE_PRODUCT = [0.16, 1, 0.3, 1] as const;

/** Heroセクションのメインコピーと簡易空室検索。 */
export default function HeroStatement() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.3 : 0.8, ease: EASE_PRODUCT }}
      className="max-w-xl"
    >
      <p className="font-sans-jp text-sm tracking-[0.2em] text-amber uppercase">Yukige</p>
      <h1 className="font-mincho mt-5 text-4xl leading-[1.6] font-medium text-paper sm:text-5xl">
        静けさの中に、
        <br />
        特別な一夜を
      </h1>
      <p className="font-sans-jp mt-6 text-sm leading-loose text-mist sm:text-base">
        客室数8室。一棟貸しに近い静かな時間を、記念日の夜にお届けします。
      </p>
      <HeroSearch />
    </motion.div>
  );
}
