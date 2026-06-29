import React from "react";
import HeroCarousel from "./HeroCarousel";
import HeroFeature from "./HeroFeature";
import Image from "next/image";
import Link from "next/link";

const promos = [
  {
    title: "Electronics & Gadgets",
    label: "Starting at",
    price: "₹499",
    image: "/images/HomePageImages/3.webp",
    imageAlt: "Electronics",
    href: "/shop",
    cta: "Explore",
  },
  {
    title: "More Offers",
    label: "From just",
    price: "₹99",
    image: "/images/HomePageImages/4.webp",
    imageAlt: "Books and fashion",
    href: "/shop",
    cta: "View All",
  },
];

const Hero = () => {
  return (
    <section className="swiss-hero">
      <div className="swiss-hero__inner">
        <div className="swiss-hero__main">
          <HeroCarousel />

          <div className="swiss-hero__promos">
            {promos.map((promo, index) => (
              <article key={promo.title} className="swiss-hero__promo">
                <span className="swiss-hero__promo-index">
                  {String(index + 3).padStart(2, "0")}
                </span>

                <div className="swiss-hero__promo-body">
                  <Link href={promo.href} className="swiss-hero__promo-title">
                    {promo.title}
                  </Link>
                  <p className="swiss-hero__promo-label">{promo.label}</p>
                  <p className="swiss-hero__promo-price">{promo.price}</p>
                  <Link href={promo.href} className="swiss-hero__promo-cta">
                    {promo.cta}
                  </Link>
                </div>

                <div className="swiss-hero__promo-media">
                  <Image
                    src={promo.image}
                    alt={promo.imageAlt}
                    width={72}
                    height={72}
                  />
                </div>
              </article>
            ))}
          </div>

          <HeroFeature />
        </div>
      </div>
    </section>
  );
};

export default Hero;
