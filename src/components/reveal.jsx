"use client";

import { motion } from "motion/react";


const variants = {
  rise: {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  },
  slideL: {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0 },
  },
  slideR: {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0 },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 },
  },
  blur: {
    hidden: { opacity: 0, filter: "blur(12px)" },
    show: { opacity: 1, filter: "blur(0px)" },
  },
  pop: {
    hidden: { opacity: 0, scale: 0.85 },
    show: { opacity: 1, scale: 1 },
  },
  flip: {
    hidden: { opacity: 0, rotateX: -25 },
    show: { opacity: 1, rotateX: 0 },
  },
};

export default function Reveal({
  children,
  variant = "rise",
  delay = 0,
  duration = 0.6,
  className = "",
  style,
  id,
  as = "div",
}) {
  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      id={id}
      className={className}
      style={style}
      variants={variants[variant] || variants.rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
        ...(variant === "pop" ? { type: "spring", bounce: 0.4 } : {}),
      }}
    >
      {children}
    </MotionTag>
  );
}
