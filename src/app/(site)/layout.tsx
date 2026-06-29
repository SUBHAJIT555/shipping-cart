"use client";
import { useState, useEffect } from "react";
import "../css/style.css";
import "../css/swiss-theme.css";
import "../css/swiss-header.css";
import "../css/swiss-hero.css";
import "../css/swiss-new-arrivals.css";
import "../css/minimal-new-arrivals.css";
import "../css/swiss-categories.css";
import "../css/swiss-quick-view.css";
import "../css/swiss-promo-banner.css";
import "../css/swiss-best-seller.css";
import "../css/swiss-testimonials.css";
import "../css/swiss-newsletter.css";
import "../css/swiss-footer.css";
import "../css/swiss-cart-drawer.css";
import "../css/swiss-breadcrumb.css";
import "../css/swiss-cart-page.css";
import "../css/swiss-wishlist-page.css";
import "../css/swiss-contact.css";
import "../css/swiss-about.css";
import "../css/swiss-faq.css";
import "../css/swiss-shop.css";
import "../css/swiss-checkout.css";
import "../css/swiss-legal.css";
import "../css/swiss-scroll-top.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

import { ModalProvider } from "../context/QuickViewModalContext";
import { CartModalProvider } from "../context/CartSidebarModalContext";
import { ReduxProvider } from "@/redux/provider";
import { ThemeProvider } from "@/context/ThemeContext";
import QuickViewModal from "@/components/Common/QuickViewModal";
import CartSidebarModal from "@/components/Common/CartSidebarModal";
import { PreviewSliderProvider } from "../context/PreviewSliderContext";
import PreviewSliderModal from "@/components/Common/PreviewSlider";

import ScrollToTop from "@/components/Common/ScrollToTop";
import PreLoader from "@/components/Common/PreLoader";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  return (
    <>
      {loading ? (
        <PreLoader />
      ) : (
        <>
          <ThemeProvider>
            <ReduxProvider>
              <CartModalProvider>
                <ModalProvider>
                  <PreviewSliderProvider>
                    <Header />
                    {children}

                    <QuickViewModal />
                    <CartSidebarModal />
                    <PreviewSliderModal />
                  </PreviewSliderProvider>
                </ModalProvider>
              </CartModalProvider>
            </ReduxProvider>
            <ScrollToTop />
            <Footer />
          </ThemeProvider>
        </>
      )}
    </>
  );
}
