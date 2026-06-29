import React from "react";
import Image from "next/image";
import { Testimonial } from "@/types/testimonial";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

const TestimonialCard = ({ testimonial, index }: TestimonialCardProps) => {
  return (
    <article className="swiss-testimonial-card">
      <div className="swiss-testimonial-card__body">
        <span className="swiss-testimonial-card__index">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="swiss-testimonial-card__rating" aria-label="5 out of 5 stars">
          <div className="swiss-testimonial-card__stars">
            {Array.from({ length: 5 }).map((_, starIndex) => (
              <svg
                key={starIndex}
                width="12"
                height="12"
                viewBox="0 0 14 14"
                fill="currentColor"
                aria-hidden
              >
                <path d="M7 0.5L8.57 4.36L12.73 4.68L9.64 7.36L10.73 11.5L7 9.36L3.27 11.5L4.36 7.36L1.27 4.68L5.43 4.36L7 0.5Z" />
              </svg>
            ))}
          </div>
          <span className="swiss-testimonial-card__rating-label">5.0</span>
        </div>

        <p className="swiss-testimonial-card__review">
          &ldquo;{testimonial.review}&rdquo;
        </p>
      </div>

      <footer className="swiss-testimonial-card__author-bar">
        <div className="swiss-testimonial-card__avatar">
          <Image
            src={testimonial.authorImg}
            alt={testimonial.authorName}
            width={36}
            height={36}
          />
        </div>

        <div>
          <h3 className="swiss-testimonial-card__name">{testimonial.authorName}</h3>
          <p className="swiss-testimonial-card__role">{testimonial.authorRole}</p>
        </div>
      </footer>
    </article>
  );
};

export default TestimonialCard;
