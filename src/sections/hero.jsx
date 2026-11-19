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
        className="absolute inset-0 h-full w-full"
      >
        {heroSlides.map((slide, i) => {
          // Only the first slide carries the page's single <h1>.
          const Heading = i === 0 ? "h1" : "p";
          return (
          <SwiperSlide key={i}>
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden px-6 pb-16 pt-28 sm:px-10 sm:pb-20 sm:pt-32 md:px-14 md:pb-24 md:pt-36 lg:pb-[180px] lg:pt-[390px]">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={i === 0}
                quality={70}
                sizes="100vw"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,22,26,0.55)_0%,rgba(15,22,26,0.32)_42%,rgba(15,22,26,0.72)_100%)]" />

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_75%_at_50%_48%,rgba(15,22,26,0.45)_0%,transparent_70%)]" />

              <div className="relative flex w-full max-w-[860px] flex-col items-center justify-center">
                <p className="mb-[18px] flex items-center gap-2.5 text-center sm:font-bold font-bold text-[16px] uppercase tracking-[0.24em] text-accent sm:mb-[26px] sm:gap-3.5 sm:text-[18px] sm:tracking-[0.28em]">
                  <span className="inline-block h-px w-9 bg-accent" />
                  {slide.eyebrow}
                </p>
                <Heading className="mb-5 font-serif text-[clamp(34px,8vw,88px)] font-light leading-[1.1] tracking-[-0.015em] text-white sm:mb-7 sm:leading-[1.05]">
                  {slide.line1}
                  <br />
                  <span className={gradientText}>{slide.line2}</span>
                </Heading>
                <p className="max-w-[520px] text-lg font-medium leading-[1.65] text-white/70 sm:text-lg sm:leading-[1.75]">
                  {slide.body}
                </p>
              </div>
            </div>
          </SwiperSlide>
          );
        })}
      </Swiper>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-[2] h-[130px] w-full bg-[url('/images/wave.svg')] bg-[length:100%_100%] bg-no-repeat"
      />
    </section>
  );
}
