"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { LanguageProvider } from "@/components/LanguageContext";

/* LazyMotion loads only the animation features we use (fades, transforms,
 * hover/in-view gestures). `strict` makes any leftover `motion.*` component
 * throw in development instead of silently adding the full bundle back.
 * reducedMotion="user": when the OS asks for reduced motion, framer-motion
 * drops transform and layout animations (opacity fades still run). */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>{children}</LanguageProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
