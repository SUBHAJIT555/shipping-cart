import React from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Headphones,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Target,
  Truck,
  Users,
} from "lucide-react";
import Breadcrumb from "../Common/Breadcrumb";
import Logo from "../Common/Logo";
import { siteConfig } from "@/config/site";

const stats = [
  { value: "10K+", label: "Happy orders" },
  { value: "500+", label: "Products curated" },
  { value: "Pan-India", label: "Delivery coverage" },
  { value: "7-day", label: "Easy returns" },
];

const timeline = [
  {
    year: "The start",
    title: "Built for India",
    text: "A small team set out to offer honest prices on everyday essentials.",
    icon: Sparkles,
  },
  {
    year: "Growing",
    title: "Expanded our range",
    text: "Electronics, books, stationery, and fashion — all under one roof.",
    icon: Star,
  },
  {
    year: "Today",
    title: "Serving nationwide",
    text: "Trusted by shoppers across India with reliable delivery and support.",
    icon: MapPin,
  },
];

const values = [
  "Made for India — products and service built for Indian needs",
  "Quality and value — curated range at honest prices",
  "Transparency and trust — clear pricing, no hidden charges",
  "Reliable delivery and easy returns across India",
];

const features = [
  {
    icon: BadgeCheck,
    title: "Quality Guaranteed",
    text: "Every product is curated for Indian customers — electronics, stationery, books, and garments that meet our standards.",
    candy: "blue" as const,
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    text: "Shop with confidence — our 7-day return policy and simple process are designed for Indian shoppers.",
    candy: "green" as const,
  },
  {
    icon: Truck,
    title: "Delivery Across India",
    text: "We ship to every corner of India. Free delivery on orders above ₹499 so you get more value.",
    candy: "blue" as const,
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    text: "Pay safely with UPI, cards, and other methods. Your data is protected with secure encryption.",
    candy: "green" as const,
  },
  {
    icon: Headphones,
    title: "India-Focused Support",
    text: "Our support team understands Indian shoppers. Reach out anytime for help.",
    candy: "blue" as const,
  },
  {
    icon: Tag,
    title: "Honest Prices",
    text: "No inflated prices — just fair value for Indian customers on everything we sell.",
    candy: "green" as const,
  },
];

const About = () => {
  return (
    <div className="swiss-about">
      <Breadcrumb
        title="About Us"
        pages={["About Us"]}
        description={`The story behind ${siteConfig.brand.name} — India's trusted everyday store.`}
      />

      {/* Hero */}
      <section className="swiss-about__hero">
        <div className="swiss-about__hero-inner">
          <div>
            <p className="swiss-about__eyebrow">Our brand</p>
            <h2 className="swiss-about__hero-title">
              Welcome to {siteConfig.brand.name}
            </h2>
            <p className="swiss-about__hero-text">
              {siteConfig.brand.description}
            </p>
            <div className="swiss-about__hero-actions">
              <Link href="/shop" className="swiss-about__btn">
                Shop Now
              </Link>
              <Link href="/contact" className="swiss-about__btn">
                Contact Us
              </Link>
            </div>
          </div>

          <aside className="swiss-about__brand-card">
            <div className="swiss-about__brand-card-inner">
              <div className="swiss-about__brand-logo">
                <Logo iconClassName="size-7" textClassName="text-lg" />
              </div>
              <p className="swiss-about__brand-tagline">
                Made in India · For India
              </p>
              <p className="swiss-about__brand-quote">
                &ldquo;Honest prices, reliable service, products you can
                trust.&rdquo;
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Stats */}
      <section className="swiss-about__stats" aria-label="Highlights">
        <div className="swiss-about__stats-inner">
          {stats.map((stat) => (
            <div key={stat.label} className="swiss-about__stat">
              <p className="swiss-about__stat-value">{stat.value}</p>
              <p className="swiss-about__stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="swiss-about__section">
        <div className="swiss-about__section-head">
          <p className="swiss-about__eyebrow">Our story</p>
          <h2 className="swiss-about__section-title">
            From a small idea to a nationwide store
          </h2>
          <p className="swiss-about__section-desc">
            How {siteConfig.brand.name} grew by putting quality and customer
            trust first.
          </p>
        </div>

        <div className="swiss-about__story">
          <div className="swiss-about__timeline">
            {timeline.map((item) => (
              <div key={item.title} className="swiss-about__timeline-item">
                <span className="swiss-about__timeline-marker" aria-hidden>
                  <item.icon className="size-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="swiss-about__timeline-year">{item.year}</p>
                  <p className="swiss-about__timeline-title">{item.title}</p>
                  <p className="swiss-about__timeline-text">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="swiss-about__prose">
            <p>
              {siteConfig.brand.name} was born in India with one goal: to give
              Indian customers a trusted place to shop for electronics,
              stationery, books, and fashion at honest prices. We started as a
              small team focused on the Indian market and have grown by putting
              quality and customer trust first.
            </p>
            <p>
              We work with trusted suppliers and brands to bring you mobile
              accessories, smart gadgets, computer accessories, home
              electronics, books, stationery, and apparel for men, women, and
              kids. Every product is chosen with Indian homes and budgets in
              mind.
            </p>
            <p>
              As an Indian brand, we understand what you need: reliable delivery
              across the country, easy returns, secure payments including UPI and
              cards, and support when you need it. We are here to serve India,
              one order at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values bento */}
      <section className="swiss-about__section swiss-about__section--no-bottom">
        <div className="swiss-about__bento">
          <article className="swiss-about__bento-card">
            <div className="swiss-about__bento-card-inner">
              <div className="swiss-about__bento-icon-row">
                <span className="swiss-about__bento-icon" aria-hidden>
                    <Target strokeWidth={2} />
                </span>
                <h3 className="swiss-about__bento-label">Our Mission</h3>
              </div>
              <p className="swiss-about__bento-text">
                To be India&apos;s trusted everyday store-offering quality
                electronics, stationery, books, and garments at honest prices,
                with safe payments and service that puts Indian customers first.
              </p>
            </div>
          </article>

          <article className="swiss-about__bento-card">
            <div className="swiss-about__bento-card-inner">
              <div className="swiss-about__bento-icon-row">
                <span className="swiss-about__bento-icon" aria-hidden>
                    <Users strokeWidth={2} />
                </span>
                <h3 className="swiss-about__bento-label">Our Values</h3>
              </div>
              <ul className="swiss-about__values-list">
                {values.map((value) => (
                  <li key={value} className="swiss-about__value-item">
                    <span className="swiss-about__value-check" aria-hidden>
                      <BadgeCheck className="size-3" strokeWidth={2.5} />
                    </span>
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      {/* Why choose us */}
      <section className="swiss-about__section swiss-about__section--no-bottom">
        <div className="swiss-about__section-head">
          <p className="swiss-about__eyebrow">Why us</p>
          <h2 className="swiss-about__section-title">
            Why choose {siteConfig.brand.name}?
          </h2>
          <p className="swiss-about__section-desc">
            Everything we do is designed around how Indians shop — online and
            offline.
          </p>
        </div>

        <div className="swiss-about__features">
          {features.map((feature) => (
            <article key={feature.title} className="swiss-about__feature">
              <div className="swiss-about__feature-inner">
                <span className="swiss-about__feature-icon" aria-hidden>
                  <feature.icon strokeWidth={2} />
                </span>
                <h3 className="swiss-about__feature-title">{feature.title}</h3>
                <p className="swiss-about__feature-text">{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="swiss-about__cta">
        <div className="swiss-about__cta-inner">
          <h2 className="swiss-about__cta-title">Ready to start shopping?</h2>
          <p className="swiss-about__cta-text">
            Browse our collections or get in touch — we&apos;re here to help
            every step of the way.
          </p>
          <div className="swiss-about__cta-actions">
            <Link href="/shop" className="swiss-about__btn">
              Explore Products
            </Link>
            <Link href="/contact" className="swiss-about__btn">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
