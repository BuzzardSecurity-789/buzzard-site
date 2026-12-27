"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay } from "swiper/modules";
import { testimonials, testimonialsHeading } from "@/content/testimonials";
import { Reveal, SectionHeading } from "@/components";

import "swiper/css";

export default function Testimonials() {
  return (
    <section className="bg-light py-[clamp(4.5rem,9vw,7.5rem)] text-ink">
      <div className="mx-auto w-[min(1200px,92%)]">
        <SectionHeading {...testimonialsHeading} light />
        <Reveal>
          <Swiper
            modules={[A11y, Autoplay]}
            loop
            grabCursor
            speed={800}
            autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            slidesPerView={1}
            spaceBetween={16}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name} className="h-auto!">
                <figure className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-light-2 bg-white p-8">
                  <blockquote className="text-[17px] leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-medium text-light">
                      {t.initial}
                    </span>
                    <div>
                      <strong className="block text-[15px] font-medium">{t.company}</strong>
                      <span className="block text-[15px] font-medium">
                        {t.name} <span className="text-sm text-ink-muted">({t.role})</span>
                      </span>
                    </div>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
