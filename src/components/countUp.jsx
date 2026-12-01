"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";

export default function CountUp({ to, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => (ref.current.textContent = Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className={className}>
      {to}
    </span>
  );
}
