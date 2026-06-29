"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Image from "next/image";
import { Check, Expand, Heart, Minus, Plus, ShoppingCart, X } from "lucide-react";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { AppDispatch, useAppSelector } from "@/redux/store";
import { addItemToCart } from "@/redux/features/cart-slice";
import {
  addItemToWishlist,
  removeItemFromWishlist,
} from "@/redux/features/wishlist-slice";
import { useDispatch } from "react-redux";
import { usePreviewSlider } from "@/app/context/PreviewSliderContext";
import { updateproductDetails } from "@/redux/features/product-details";
import { cn } from "@/lib/utils";

const QuickViewModal = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { isModalOpen, closeModal } = useModalContext();
  const { openPreviewModal } = usePreviewSlider();
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch<AppDispatch>();

  const product = useAppSelector((state) => state.quickViewReducer.value);
  const cartItems = useAppSelector((state) => state.cartReducer.items);
  const wishlistItems = useAppSelector((state) => state.wishlistReducer.items);
  const isInCart = cartItems.some((item) => item.id === product.id);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const handleCloseModal = useCallback(() => {
    closeModal();
    const params = new URLSearchParams(searchParams.toString());
    params.delete("productId");
    const newUrl = params.toString()
      ? `${pathname}?${params.toString()}`
      : pathname;
    router.replace(newUrl, { scroll: false });
  }, [searchParams, router, pathname, closeModal]);

  const discountPercentage =
    product.price > 0
      ? Math.round(
          ((product.price - product.discountedPrice) / product.price) * 100
        )
      : 0;

  const handlePreviewSlider = () => {
    dispatch(updateproductDetails(product));
    openPreviewModal();
  };

  const handleAddToCart = () => {
    if (isInCart) {
      return;
    }

    dispatch(
      addItemToCart({
        ...product,
        quantity,
      })
    );
  };

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      dispatch(removeItemFromWishlist(product.id));
      return;
    }

    dispatch(
      addItemToWishlist({
        ...product,
        status: "available",
        quantity: 1,
      })
    );
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Element;
      if (!target.closest(".swiss-quick-view__dialog")) {
        handleCloseModal();
      }
    }

    if (isModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      setQuantity(1);
    };
  }, [isModalOpen, handleCloseModal]);

  if (!isModalOpen) {
    return null;
  }

  const badgeLabel = product.isNewArrival
    ? "New Arrival"
    : product.isBestSelling
      ? "Best Selling"
      : product.isTrending
        ? "Trending"
        : discountPercentage > 0
          ? `Sale −${discountPercentage}%`
          : null;

  return (
    <div
      className="swiss-quick-view__backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.title}`}
    >
      <div className="swiss-quick-view__dialog modal-content">
        <div className="swiss-quick-view__head">
          <span className="swiss-quick-view__head-label">Quick View</span>
          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Close quick view"
            className="swiss-quick-view__close"
          >
            <X className="size-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="swiss-quick-view__body">
          <div className="swiss-quick-view__media">
            {product.img && (
              <Image
                src={product.img}
                alt={product.title}
                width={420}
                height={420}
              />
            )}
          </div>

          <div className="swiss-quick-view__content">
            {badgeLabel && (
              <span className="swiss-quick-view__badge">{badgeLabel}</span>
            )}

            <h3 className="swiss-quick-view__title">{product.title}</h3>

            <div className="swiss-quick-view__meta">
              <p className="swiss-quick-view__reviews">
                {product.reviews || 0} reviews
              </p>
              <span
                className={cn(
                  "swiss-quick-view__stock",
                  product.inStock === false && "is-out"
                )}
              >
                {product.inStock !== false ? "In stock" : "Out of stock"}
              </span>
            </div>

            <p className="swiss-quick-view__description">
              {product.description ||
                "Premium quality product with excellent features and durability. Perfect for everyday use."}
            </p>

            <div className="swiss-quick-view__purchase">
              <div>
                <span className="swiss-quick-view__field-label">Price</span>
                <div className="swiss-quick-view__price-row">
                  <span className="swiss-quick-view__price">
                    ₹{product.discountedPrice.toLocaleString("en-IN")}
                  </span>
                  {product.price > product.discountedPrice && (
                    <>
                      <span className="swiss-quick-view__price-old">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      {discountPercentage > 0 && (
                        <span className="swiss-quick-view__discount">
                          −{discountPercentage}%
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>

              <div>
                <span className="swiss-quick-view__field-label">Quantity</span>
                <div className="swiss-quick-view__qty">
                  <button
                    type="button"
                    onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                    aria-label="Decrease quantity"
                    className="swiss-quick-view__qty-btn"
                    disabled={quantity <= 1}
                  >
                    <Minus className="size-3.5" strokeWidth={2} />
                  </button>

                  <span className="swiss-quick-view__qty-value">{quantity}</span>

                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                    className="swiss-quick-view__qty-btn"
                  >
                    <Plus className="size-3.5" strokeWidth={2} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="swiss-quick-view__foot">
          <button
            type="button"
            onClick={handlePreviewSlider}
            aria-label="Open image preview"
            className="swiss-quick-view__view-btn"
          >
            <Expand className="size-3.5 shrink-0" strokeWidth={1.75} />
            View
          </button>

          <button
            type="button"
            className={cn(
              "swiss-quick-view__cart-btn",
              isInCart && "is-in-cart"
            )}
            onClick={handleAddToCart}
            disabled={product.inStock === false}
            aria-label={
              isInCart
                ? `${product.title} added to cart`
                : `Add ${product.title} to cart`
            }
          >
            {isInCart ? (
              <>
                <Check className="size-3.5 shrink-0" strokeWidth={2.5} />
                In cart
              </>
            ) : (
              <>
                <ShoppingCart className="size-3.5 shrink-0" strokeWidth={2} />
                Add to cart
              </>
            )}
          </button>

          <button
            type="button"
            aria-label={
              isInWishlist ? "Remove from wishlist" : "Add to wishlist"
            }
            className={cn(
              "swiss-quick-view__wish-btn",
              isInWishlist && "is-active"
            )}
            onClick={handleWishlistToggle}
          >
            <Heart
              className="size-3.5"
              strokeWidth={1.75}
              fill={isInWishlist ? "currentColor" : "none"}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
