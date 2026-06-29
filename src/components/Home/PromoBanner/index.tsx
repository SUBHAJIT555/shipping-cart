import React from "react";
import Image from "next/image";
import Link from "next/link";

const featuredPromo = {
  eyebrow: "Limited time",
  category: "Electronics, Books, Stationery & Garments",
  title: "Up to 30% off — electronics, books & more",
  description:
    "Shop mobile accessories, smart gadgets, computer accessories, home electronics, books, stationery, and fashion for men, women & kids. Quality products at great prices, delivered across India.",
  image: "/images/HomePageImages/6.webp",
  imageAlt: "Electronics and lifestyle products",
  href: "/shop",
  cta: "Shop Now",
};

const compactPromos = [
  {
    eyebrow: "Books & Stationery",
    title: "Office Essentials",
    highlight: "Flat 20% off",
    description:
      "Notebooks, pens, desk organizers, and everyday office must-haves.",
    image: "/images/HomePageImages/7.webp",
    imageAlt: "Books and stationery",
    href: "/shop",
    cta: "Shop Now",
    imageSide: "left" as const,
  },
  {
    eyebrow: "Men's, Women's & Kids' Wear",
    title: "Up to 40% off fashion",
    highlight: "New season styles",
    description:
      "Fresh garments for the whole family — quality fabric, great fits, honest prices.",
    image: "/images/HomePageImages/5.webp",
    imageAlt: "Fashion apparel",
    href: "/shop",
    cta: "Shop Now",
    imageSide: "right" as const,
  },
];

const PromoBanner = () => {
  return (
    <section className="swiss-promo">
      <div className="swiss-promo__inner">
        <div className="swiss-promo__head">
          <div>
            <span className="swiss-promo__label">Special Offers</span>
            <h2 className="swiss-promo__title">Deals You&apos;ll Love</h2>
            <p className="swiss-promo__desc">
              Curated savings across our most popular categories — honest prices,
              maximum value.
            </p>
          </div>

          <Link href="/shop" className="swiss-promo__head-cta">
            View All
          </Link>
        </div>

        <div className="swiss-promo__panel">
          <article className="swiss-promo__featured">
            <div className="swiss-promo__featured-copy">
              <span className="swiss-promo__index">01</span>
              <span className="swiss-promo__eyebrow">{featuredPromo.eyebrow}</span>
              <p className="swiss-promo__meta">{featuredPromo.category}</p>
              <h3 className="swiss-promo__card-title">{featuredPromo.title}</h3>
              <p className="swiss-promo__text">{featuredPromo.description}</p>
              <Link href={featuredPromo.href} className="swiss-promo__cta">
                {featuredPromo.cta}
              </Link>
            </div>

            <div className="swiss-promo__featured-media">
              <Image
                src={featuredPromo.image}
                alt={featuredPromo.imageAlt}
                width={274}
                height={350}
              />
            </div>
          </article>

          <div className="swiss-promo__grid">
            {compactPromos.map((promo, index) => (
              <article
                key={promo.title}
                className={`swiss-promo__card swiss-promo__card--image-${promo.imageSide}`}
              >
                <div className="swiss-promo__card-bar">
                  <span className="swiss-promo__index">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <span className="swiss-promo__card-bar-label">
                    {promo.eyebrow}
                  </span>
                </div>

                <div className="swiss-promo__card-inner">
                  <div className="swiss-promo__card-media">
                    <Image
                      src={promo.image}
                      alt={promo.imageAlt}
                      width={200}
                      height={200}
                    />
                  </div>

                  <div className="swiss-promo__card-copy">
                    <h3 className="swiss-promo__card-title">{promo.title}</h3>
                    <span className="swiss-promo__badge">{promo.highlight}</span>
                    <p className="swiss-promo__text">{promo.description}</p>
                    <Link href={promo.href} className="swiss-promo__cta">
                      {promo.cta}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
