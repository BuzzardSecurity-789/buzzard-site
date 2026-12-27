"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { clients, clientsHeading } from "@/content/clients";

import "swiper/css";

export default function ClientsMarquee() {
  return (
    <section className="border-y border-line bg-bg-2 py-12">
      <div className="mx-auto w-[min(1200px,92%)]">
        <p className="mb-8 text-center text-sm text-dim">{clientsHeading}</p>
        <Swiper
          modules={[Autoplay]}
          loop
          speed={800}
          autoplay={{ delay: 2000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          slidesPerView={2}
          spaceBetween={32}
          breakpoints={{
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4, spaceBetween: 64 },
          }}
        >
          {clients.map((src, i) => (
            <SwiperSlide key={src}>
              <Image
                src={src}
                width={200}
                height={60}
                alt={`Buzzard Security client logo ${i + 1}`}
                className="mx-auto h-14 w-full max-w-50 object-contain opacity-60 brightness-0 invert"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
