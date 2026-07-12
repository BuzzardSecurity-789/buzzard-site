"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { heroSlides } from "@/content/hero";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const gradientText =
  "italic bg-clip-text text-transparent bg-[linear-gradient(105deg,#A7C7D3,var(--color-accent)_55%,#CFE1E8)]";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-76px)] items-center justify-center overflow-hidden -mt-px bg-ink text-center">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        speed={1000}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="absolute inset-0 h-full w-full [--swiper-pagination-bottom:96px] [--swiper-pagination-bullet-horizontal-gap:5px] [--swiper-pagination-bullet-inactive-color:#ffffff] [--swiper-pagination-bullet-inactive-opacity:0.35] [--swiper-pagination-bullet-size:9px] [--swiper-pagination-color:var(--color-accent)]"
      >
        {heroSlides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className="relative flex h-full w-full items-center justify-center px-6 pb-[180px] pt-[120px] md:px-14">
              <Image
                src={slide.image}
                alt={slide.eyebrow}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,22,26,0.55)_0%,rgba(15,22,26,0.32)_42%,rgba(15,22,26,0.72)_100%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_75%_at_50%_48%,rgba(15,22,26,0.45)_0%,transparent_70%)]" />

              <div className="relative flex w-full max-w-[860px] flex-col items-center justify-center">
                <p className="mb-[26px] flex items-center gap-3.5 text-[11px] uppercase tracking-[0.28em] text-accent">
                  <span className="inline-block h-px w-9 bg-accent" />
                  {slide.eyebrow}
                </p>
                <h1 className="mb-7 font-serif text-[clamp(52px,6vw,88px)] font-light leading-[1.05] tracking-[-0.015em] text-white">
                  {slide.line1}
                  <br />
                  <span className={gradientText}>{slide.line2}</span>
                </h1>
                <p className="max-w-[520px] text-base font-light leading-[1.75] text-white/70">
                  {slide.body}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-[2] block h-[130px] w-full"
      >
        <path
          d="M0,160 L0,96 C240,20 480,20 720,74 C960,128 1200,150 1440,72 L1440,160 Z"
          fill="#F1F4F5"
        />
      </svg>
    </section>
  );
}
