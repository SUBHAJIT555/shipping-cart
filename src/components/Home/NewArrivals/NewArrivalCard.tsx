"use client";

import Image from "next/image";
import { Check, Eye, Heart, Plus } from "lucide-react";
import { Product } from "@/types/product";
import { useModalContext } from "@/app/context/QuickViewModalContext";
import { updateQuickView } from "@/redux/features/quickView-slice";
import { addItemToCart } from "@/redux/features/cart-slice";
import {
  addItemToWishlist,
  removeItemFromWishlist,
} from "@/redux/features/wishlist-slice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { cn } from "@/lib/utils";

interface NewArrivalCardProps {
  item: Product;
  index: number;
}

const stopCardClick = (event: React.MouseEvent) => {
  event.stopPropagation();
};

const NewArrivalCard = ({ item, index }: NewArrivalCardProps) => {
  const { openModal } = useModalContext();
  const dispatch = useDispatch<AppDispatch>();
  const wishlistItems = useSelector(
    (state: RootState) => state.wishlistReducer.items
  );
  const cartItems = useSelector((state: RootState) => state.cartReducer.items);
  const isInWishlist = wishlistItems.some((w) => w.id === item.id);
  const isInCart = cartItems.some((cartItem) => cartItem.id === item.id);

  const discount =
    item.price > 0
      ? Math.round(((item.price - item.discountedPrice) / item.price) * 100)
      : 0;

  const handleQuickView = () => {
    dispatch(updateQuickView({ ...item }));
    openModal();
  };

  const handleAddToCart = () => {
    if (isInCart) {
      return;
    }

    dispatch(
      addItemToCart({
        ...item,
        quantity: 1,
      })
    );
  };

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      dispatch(removeItemFromWishlist(item.id));
      return;
    }

    dispatch(
      addItemToWishlist({
        ...item,
        status: "available",
        quantity: 1,
      })
    );
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleQuickView();
    }
  };

  return (
    <article
      className="swiss-product-card"
      onClick={handleQuickView}
      onKeyDown={handleCardKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View ${item.title}`}
    >
      <div className="swiss-product-card__figure">
        <Image
          src={item.img}
          alt={item.title}
          width={280}
          height={280}
          className="swiss-product-card__image"
        />

        <div className="swiss-product-card__figure-bar">
          <span className="swiss-product-card__index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="swiss-product-card__badge">New arrival</span>
        </div>
      </div>

      <div className="swiss-product-card__body">
        <div className="swiss-product-card__copy">
          <h3 className="swiss-product-card__title">{item.title}</h3>
          <p className="swiss-product-card__reviews">
            {item.reviews} reviews
          </p>
        </div>

        <div className="swiss-product-card__price-block">
          <span className="swiss-product-card__price">
            ₹{item.discountedPrice.toLocaleString("en-IN")}
          </span>
          {discount > 0 && (
            <div className="swiss-product-card__price-meta">
              <span className="swiss-product-card__price-old">
                ₹{item.price.toLocaleString("en-IN")}
              </span>
              <span className="swiss-product-card__discount">
                −{discount}%
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="swiss-product-card__foot" onClick={stopCardClick}>
        <button
          type="button"
          className="swiss-product-card__view-btn"
          onClick={handleQuickView}
          aria-label={`Quick view ${item.title}`}
        >
          <Eye className="size-3.5 shrink-0" strokeWidth={1.75} />
          
        </button>

        <button
          type="button"
          className={cn(
            "swiss-product-card__cart-btn",
            isInCart && "is-in-cart"
          )}
          onClick={handleAddToCart}
          aria-label={
            isInCart ? `${item.title} added to cart` : `Add ${item.title} to cart`
          }
        >
          {isInCart ? (
            <>
              <Check className="size-3.5 shrink-0" strokeWidth={2.5} />
              In cart
            </>
          ) : (
            <>
              <Plus className="size-3.5 shrink-0" strokeWidth={2.5} />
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
            "swiss-product-card__wish-btn",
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
    </article>
  );
};

export default NewArrivalCard;
