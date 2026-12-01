"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { hero, heroPhotos, heroTrust, commandPanel } from "@/content/hero";
import { phone } from "@/content/contacts";
import { Button, Eyebrow, Icon, Reveal } from "@/components";

import "swiper/css";
import "swiper/css/effect-fade";

const blips = ["top-[22%] left-[64%]", "top-[62%] left-[24%]", "top-[72%] left-[70%]"];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-36">
      <div aria-hidden="true" className="absolute inset-0">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop
          speed={1500}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          allowTouchMove={false}
          className="absolute! inset-0 h-full w-full opacity-20 grayscale contrast-110"
        >
          {heroPhotos.map((src, i) => (
            <SwiperSlide key={src}>
              <Image src={src} alt="" fill priority={i === 0} quality={60} sizes="100vw" className="object-cover" />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="bg-grid absolute inset-0 z-1" />
        <div className="absolute -right-40 -top-30 z-1 size-180 rounded-full bg-[radial-gradient(circle,rgb(59_110_246/0.28),transparent_60%)] blur-xl" />
        <div className="absolute inset-x-0 bottom-0 z-1 h-2/5 bg-linear-to-b from-transparent to-bg" />
      </div>

      <div className="relative z-10 mx-auto grid w-[min(1200px,92%)] grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mb-6 mt-5.5 text-[clamp(2.7rem,6.4vw,5.4rem)]">
            {hero.title} <span className="text-grad">{hero.accent}</span>
          </h1>
          <p className="mb-9 max-w-135 text-lg text-muted">{hero.body}</p>
          <div className="flex flex-wrap gap-3.5">
            <Button href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <Icon name="arrowRight" className="size-4.5" />
            </Button>
            <Button href={phone.whatsapp} target="_blank" rel="noopener noreferrer" variant="ghost">
              {hero.secondaryCta.label}
            </Button>
          </div>
          <div className="mt-12 flex flex-wrap gap-9 border-t border-line pt-8">
            {heroTrust.map((t) => (
              <div key={t.label}>
                <strong className={`block font-head text-[1.8rem] font-semibold ${t.gradient ? "text-grad" : ""}`}>
                  {t.value}
                </strong>
                <span className="text-[13px] text-muted">{t.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal variant="slideR" delay={0.15} className="relative w-full max-w-120 rounded-[28px] border border-line-2 bg-linear-to-b from-panel/85 to-bg/85 p-6.5 shadow-panel backdrop-blur-md lg:max-w-none">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            <span>{commandPanel.title}</span>
            <span className="inline-flex items-center gap-2 text-success-soft">
              <i className="size-2 animate-ping-ring rounded-full bg-success" />
              {commandPanel.status}
            </span>
          </div>

          <div className="relative mx-auto my-6 aspect-square w-[78%] rounded-full border border-line-2">
            <div className="absolute inset-[16%] rounded-full border border-line" />
            <div className="absolute inset-[33%] rounded-full border border-line" />
            <div className="absolute inset-0 animate-sweep rounded-full bg-[conic-gradient(from_0deg,rgb(76_141_255/0.45),transparent_22%)]" />
            {blips.map((pos) => (
              <span key={pos} className={`absolute size-2.25 rounded-full bg-accent shadow-dot ${pos}`} />
            ))}
            <div className="absolute inset-[42%] grid place-items-center rounded-full bg-grad shadow-core">
              <Icon name="shield" className="size-[55%] text-white" />
            </div>
          </div>

          <div className="grid gap-2.5">
            {commandPanel.items.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-xl border border-line bg-white/[0.035] px-4 py-3 text-sm"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-accent">{item.value}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
