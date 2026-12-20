"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { hero, heroPhotos, heroTrust, commandPanel } from "@/content/hero";
import { phone } from "@/content/contacts";
import { Button, Eyebrow, Icon, Reveal } from "@/components";

import "swiper/css";
import "swiper/css/effect-fade";

export default function Hero() {
  return (
    <section className="flex min-h-svh items-center pb-20 pt-32">
      <div className="mx-auto grid w-[min(1200px,92%)] grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mb-6 mt-6 text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.04] tracking-[-0.03em]">
            {hero.title} <span className="text-muted">{hero.accent}</span>
          </h1>
          <p className="mb-8 max-w-xl text-lg text-muted">{hero.body}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <Icon name="arrowRight" className="size-4.5" />
            </Button>
            <Button href={phone.whatsapp} target="_blank" rel="noopener noreferrer" variant="ghost">
              <Icon name="whatsapp" className="size-4.5 text-whatsapp" />
              {hero.secondaryCta.label}
            </Button>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-8 border-t border-line pt-8">
            {heroTrust.map((t) => (
              <div key={t.label}>
                <dt className="text-sm text-dim">{t.label}</dt>
                <dd className={`mt-1 font-mono text-2xl font-medium tabular-nums ${t.highlight ? "text-accent" : "text-text"}`}>
                  {t.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="overflow-hidden rounded-2xl border border-line-2 bg-panel">
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            loop
            speed={1200}
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            allowTouchMove={false}
            className="aspect-[4/3] w-full"
          >
            {heroPhotos.map((src, i) => (
              <SwiperSlide key={src}>
                <Image
                  src={src}
                  alt={hero.photoAlt}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 1024px) 92vw, 600px"
                  className="object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="border-t border-line-2 px-6 py-4">
            <div className="flex items-center justify-between pb-3 text-sm">
              <span className="font-medium">{commandPanel.title}</span>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-success">
                <i className="size-1.5 rounded-full bg-success" />
                {commandPanel.status}
              </span>
            </div>
            <ul className="divide-y divide-line">
              {commandPanel.items.map((item) => (
                <li key={item.label} className="flex items-center justify-between py-3 text-sm">
                  <span className="text-muted">{item.label}</span>
                  <span className="font-mono text-xs text-text">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
