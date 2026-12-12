"use client";

import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "@/components/LanguageContext";

/* reducedMotion="user": when the OS asks for reduced motion, framer-motion
 * drops transform and layout animations (opacity fades still run). */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>{children}</LanguageProvider>
    </MotionConfig>
  );
}
