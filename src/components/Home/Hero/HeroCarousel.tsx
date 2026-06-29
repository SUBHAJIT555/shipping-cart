"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

import "swiper/css/pagination";
import "swiper/css";

const brandName = siteConfig.brand.name;

const slides = [
  {
    eyebrow: brandName,
    stat: null,
    statLabel: null,
    title: "Electronics, stationery, books & fashion",
    description:
      "Everything you need—gadgets, study supplies, books and fashion. Quality products at honest prices, delivered across India.",
    image: "/images/HomePageImages/1.webp",
    imageAlt: "Shopping collection",
    cta: "Shop Now",
  },
  {
    eyebrow: "Limited offer",
    stat: "30%",
    statLabel: "off",
    title: "Best deals on electronics & more",
    description:
      "Shop electronics, stationery, books, garments and more. Curated picks built for the Indian market.",
    image: "/images/HomePageImages/2.webp",
    imageAlt: "Sale products",
    cta: "Grab Deals",
  },
];

const HeroCarousel = () => {
  return (
    <Swiper
      spaceBetween={0}
      slidesPerView={1}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      modules={[Autoplay, Pagination]}
      className="swiss-hero-carousel"
      observer
      observeParents
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={slide.title}>
          <div className="swiss-hero__slide">
            <div className="swiss-hero__slide-content">
              <span className="swiss-hero__slide-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="swiss-hero__eyebrow">{slide.eyebrow}</span>

              {slide.stat && (
                <div className="swiss-hero__stat">
                  <span className="swiss-hero__stat-value">{slide.stat}</span>
                  <span>{slide.statLabel}</span>
                </div>
              )}

              <h1 className="swiss-hero__title">{slide.title}</h1>

              <p className="swiss-hero__desc">{slide.description}</p>

              <Link href="/shop" className="swiss-hero__cta">
                {slide.cta}
              </Link>
            </div>

            <div className="swiss-hero__slide-media">
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                width={560}
                height={420}
                priority={index === 0}
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroCarousel;
