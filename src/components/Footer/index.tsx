import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import Logo from "../Common/Logo";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Cart", href: "/cart" },
  { label: "FAQ", href: "/faqs" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Terms and Conditions", href: "/terms-of-use" },
  { label: "Refund Policy", href: "/refund-policy" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="swiss-footer">
      <div className="swiss-footer__accent" aria-hidden />

      <div className="swiss-footer__inner">
        <div className="swiss-footer__main">
          <div className="swiss-footer__col">
            <Link href="/" className="inline-block">
              <Logo iconClassName="size-6" textClassName="text-[1.0625rem]" />
            </Link>
            <p className="swiss-footer__brand-desc">
              {siteConfig.brand.description}
            </p>
          </div>

          <div className="swiss-footer__col">
            <h2 className="swiss-footer__heading">Quick Links</h2>
            <ul className="swiss-footer__links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="swiss-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="swiss-footer__col">
            <h2 className="swiss-footer__heading">Legal</h2>
            <ul className="swiss-footer__links">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="swiss-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="swiss-footer__col swiss-footer__contact-col">
            <h2 className="swiss-footer__heading">Contact</h2>
            <div className="swiss-footer__contact">
              <p className="swiss-footer__contact-text">
                {siteConfig.brand.address.street}
                <br />
                {siteConfig.brand.address.city}, {siteConfig.brand.address.state}{" "}
                {siteConfig.brand.address.zip}
              </p>

              <div className="swiss-footer__contact-row">
                <span className="swiss-footer__icon-wrap" aria-hidden>
                  <MapPin className="size-3.5" strokeWidth={1.75} />
                </span>
                <span className="swiss-footer__contact-value">
                  {siteConfig.brand.address.location}
                </span>
              </div>

              <div className="swiss-footer__contact-row">
                <span className="swiss-footer__icon-wrap" aria-hidden>
                  <Mail className="size-3.5" strokeWidth={1.75} />
                </span>
                <div className="swiss-footer__contact-value">
                  <a href={`mailto:${siteConfig.brand.email.general}`}>
                    {siteConfig.brand.email.general}
                  </a>
                  <p className="swiss-footer__contact-meta">
                    {siteConfig.brand.businessHours}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="swiss-footer__bottom">
          <div className="swiss-footer__bottom-inner">
            <p className="swiss-footer__copyright">
              &copy; {year} {siteConfig.brand.name}. All rights reserved.
            </p>

            <div className="swiss-footer__payments">
              <span className="swiss-footer__payments-label">We accept</span>
              <div className="swiss-footer__payment-icons">
                <Image
                  src="/images/payment/payment-01.svg"
                  alt="Visa"
                  width={66}
                  height={22}
                />
                <Image
                  src="/images/payment/payment-02.svg"
                  alt="PayPal"
                  width={18}
                  height={21}
                />
                <Image
                  src="/images/payment/payment-03.svg"
                  alt="Mastercard"
                  width={33}
                  height={24}
                />
                <Image
                  src="/images/payment/payment-04.svg"
                  alt="Apple Pay"
                  width={53}
                  height={22}
                />
                <Image
                  src="/images/payment/payment-05.svg"
                  alt="Google Pay"
                  width={56}
                  height={22}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
