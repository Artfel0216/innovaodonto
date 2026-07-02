"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, type Variants } from "framer-motion";

type AnimationVariant =
  | "fade-in-up"
  | "fade-in-left"
  | "fade-in-right"
  | "fade-in-scale"
  | "fade-in";

type Props = {
  children: ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  className?: string;
};

const variants: Record<AnimationVariant, Variants> = {
  "fade-in-up": { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
  "fade-in-left": { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } },
  "fade-in-right": { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0 } },
  "fade-in-scale": { hidden: { opacity: 0, scale: 0.92 }, visible: { opacity: 1, scale: 1 } },
  "fade-in": { hidden: { opacity: 0 }, visible: { opacity: 1 } },
};

export default function ScrollReveal({
  children,
  variant = "fade-in-up",
  delay = 0,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const v = variants[variant];

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: v.hidden,
        visible: {
          ...(v.visible as object),
          transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: delay / 1000 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
