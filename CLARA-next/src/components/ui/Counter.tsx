"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

type Props = {
  to: number;
  decimals?: number;
  format?: "plain" | "thousands";
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

const formatter = (val: number, decimals: number, format: "plain" | "thousands") => {
  if (format === "thousands") return Math.round(val).toLocaleString("es-CO");
  return val.toFixed(decimals);
};

export function Counter({ to, decimals = 0, format = "plain", duration = 1.6, prefix, suffix, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(value) {
        node.textContent = `${prefix ?? ""}${formatter(value, decimals, format)}${suffix ?? ""}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, decimals, format, duration, prefix, suffix]);

  return (
    <span ref={ref} className={className}>
      {prefix ?? ""}{formatter(0, decimals, format)}{suffix ?? ""}
    </span>
  );
}
