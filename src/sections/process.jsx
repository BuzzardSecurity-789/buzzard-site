"use client";

import { motion } from "motion/react";
import { process, processHeading } from "@/content/process";
import { Reveal, SectionHeading } from "@/components";

export default function Process() {
  return (
    <section className="bg-light py-[clamp(4.5rem,9vw,7.5rem)] text-ink">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...processHeading} center light />
        <div className="grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.num} delay={i * 0.1} className="rounded-[20px] border border-light-2 bg-white p-7">
              <span className="text-grad font-head text-5xl font-bold leading-none">{p.num}</span>
              <h3 className="mb-2 mt-4 text-xl">{p.title}</h3>
              <p className="text-[15px] text-ink-muted">{p.body}</p>
              <div className="mt-5.5 h-0.75 overflow-hidden rounded-full bg-light-2">
                <motion.i
                  className="block h-full bg-grad"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${((i + 1) / process.length) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
