"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import categoriesData from "@/constants/categoryData";
import {
  PerspectiveCarousel,
  type PerspectiveCarouselItem,
} from "@/components/ui/perspective-carousel";

const Categories = () => {
  const [isMobile, setIsMobile] = useState(false);

  const items = useMemo<PerspectiveCarouselItem[]>(
    () =>
      categoriesData.map((category) => ({
        src: category.img,
        title: category.title,
        alt: category.title,
        href: `/shop?category=${category.slug}`,
      })),
    []
  );

  const defaultActiveIndex = Math.min(2, Math.max(0, items.length - 1));
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const activeItem = items[activeIndex] ?? items[0];

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <section className="swiss-categories">
      <div className="swiss-categories__inner">
        <div className="swiss-categories__head">
          <div>
            <span className="swiss-categories__label">Categories</span>
            <h2 className="swiss-categories__title">Browse by Category</h2>
            <p className="swiss-categories__desc">
              Navigate collections in perspective — select a card, then shop the
              active category.
            </p>
          </div>

          <Link href="/shop" className="swiss-categories__cta">
            View All
          </Link>
        </div>

        <div className="swiss-categories__panel">
          <PerspectiveCarousel
            items={items}
            activeIndex={activeIndex}
            onActiveIndexChange={setActiveIndex}
            defaultActiveIndex={defaultActiveIndex}
            loop
            showSlideLabels={false}
            slideWidth={isMobile ? 156 : 196}
            rotationStep={isMobile ? 48 : 56}
            inactiveScale={isMobile ? 0.82 : 0.86}
            className="swiss-categories__carousel"
            viewportClassName="swiss-categories__viewport"
            controlsWrapperClassName="swiss-categories__controls"
            imageClassName="swiss-categories__image"
          />

          {activeItem?.href && (
            <div className="swiss-categories__footer">
              <span className="swiss-categories__footer-index">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <Link href={activeItem.href} className="swiss-categories__shop-link">
                Shop {activeItem.title}
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Categories;
