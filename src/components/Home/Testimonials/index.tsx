"use client";

import { useCallback, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { SwiperRef } from "swiper/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import testimonialsData from "./testimonialsData";
import TestimonialCard from "./TestimonialCard";

import "swiper/css";

const Testimonials = () => {
  const sliderRef = useRef<SwiperRef | null>(null);

  const handlePrev = useCallback(() => {
    sliderRef.current?.swiper.slidePrev();
  }, []);

  const handleNext = useCallback(() => {
    sliderRef.current?.swiper.slideNext();
  }, []);

  return (
    <section className="swiss-testimonials">
      <div className="swiss-testimonials__inner">
        <div className="swiss-testimonials__head">
          <div>
            <span className="swiss-testimonials__label">Testimonials</span>
            <h2 className="swiss-testimonials__title">What Our Customers Say</h2>
            <p className="swiss-testimonials__desc">
              Real feedback from shoppers across India — fast delivery, fair
              prices, and products they trust.
            </p>
          </div>

          <div className="swiss-testimonials__nav">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="swiss-testimonials__nav-btn"
            >
              <ChevronLeft className="size-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="swiss-testimonials__nav-btn"
            >
              <ChevronRight className="size-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="swiss-testimonials__panel">
          <Swiper
            ref={sliderRef}
            className="swiss-testimonials-swiper"
            slidesPerView={1}
            spaceBetween={0}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1200: {
                slidesPerView: 3,
              },
            }}
          >
            {testimonialsData.map((item, index) => (
              <SwiperSlide key={`${item.authorName}-${index}`}>
                <TestimonialCard testimonial={item} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
