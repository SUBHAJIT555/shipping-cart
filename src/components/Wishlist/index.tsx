"use client";

import React from "react";
import { Heart } from "lucide-react";
import Breadcrumb from "../Common/Breadcrumb";
import { useDispatch } from "react-redux";
import { useAppSelector, AppDispatch } from "@/redux/store";
import { removeAllItemsFromWishlist } from "@/redux/features/wishlist-slice";
import SingleItem from "./SingleItem";
import Link from "next/link";

export const Wishlist = () => {
  const dispatch = useDispatch<AppDispatch>();
  const wishlistItems = useAppSelector((state) => state.wishlistReducer.items);

  const handleClearWishlist = () => {
    dispatch(removeAllItemsFromWishlist());
  };

  return (
    <>
      <Breadcrumb
        title="Wishlist"
        pages={["Wishlist"]}
        description="Save products you love and add them to your cart when you're ready."
      />

      <section className="swiss-wishlist-page">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-6 xl:px-0">
          {wishlistItems.length > 0 ? (
            <>
              <div className="swiss-wishlist-page__header">
                <div>
                  <p className="swiss-wishlist-page__eyebrow">Saved items</p>
                  <h2 className="swiss-wishlist-page__title">
                    Your Wishlist ({wishlistItems.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleClearWishlist}
                  className="swiss-wishlist-page__clear"
                >
                  Clear wishlist
                </button>
              </div>

              <div className="swiss-wishlist-page__panel">
                <div className="swiss-wishlist-page__table-head">
                  <span>Product</span>
                  <span>Price</span>
                  <span>Stock</span>
                  <span>Action</span>
                </div>

                {wishlistItems.map((item, index) => (
                  <SingleItem
                    item={item}
                    key={item.id}
                    isLast={index === wishlistItems.length - 1}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="swiss-wishlist-page-empty">
              <div className="swiss-wishlist-page-empty__icon" aria-hidden>
                <Heart className="size-8" strokeWidth={1.5} />
              </div>
              <h2 className="swiss-wishlist-page-empty__title">
                Your wishlist is empty
              </h2>
              <p className="swiss-wishlist-page-empty__text">
                Tap the heart on any product to save it here for later.
              </p>
              <Link href="/shop" className="swiss-wishlist-page-empty__cta">
                Browse Products
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
