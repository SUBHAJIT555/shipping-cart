"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { useCartModalContext } from "@/app/context/CartSidebarModalContext";
import {
  removeItemFromCart,
  selectTotalPrice,
} from "@/redux/features/cart-slice";
import { useAppSelector } from "@/redux/store";
import { useSelector } from "react-redux";
import { cn } from "@/lib/utils";
import SingleItem from "./SingleItem";
import EmptyCart from "./EmptyCart";

const CartSidebarModal = () => {
  const { isCartModalOpen, closeCartModal } = useCartModalContext();
  const cartItems = useAppSelector((state) => state.cartReducer.items);
  const totalPrice = useSelector(selectTotalPrice);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Element;
      if (!target.closest(".swiss-cart-drawer__panel")) {
        closeCartModal();
      }
    }

    if (isCartModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [isCartModalOpen, closeCartModal]);

  return (
    <div
      className={cn("swiss-cart-drawer", isCartModalOpen && "is-open")}
      aria-hidden={!isCartModalOpen}
    >
      <button
        type="button"
        className="swiss-cart-drawer__backdrop"
        aria-label="Close cart"
        onClick={closeCartModal}
        tabIndex={isCartModalOpen ? 0 : -1}
      />

      <aside
        className="swiss-cart-drawer__panel modal-content"
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
      >
        <div className="swiss-cart-drawer__body">
          <div className="swiss-cart-drawer__header">
            <div>
              <p className="swiss-cart-drawer__eyebrow">Your bag</p>
              <h2 className="swiss-cart-drawer__title">
                Cart ({cartItems.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={closeCartModal}
              aria-label="Close cart"
              className="swiss-cart-drawer__close"
            >
              <X className="size-5" strokeWidth={1.75} />
            </button>
          </div>

          <div className="swiss-cart-drawer__items no-scrollbar">
            <div className="swiss-cart-drawer__list">
              {cartItems.length > 0 ? (
                cartItems.map((item, index) => (
                  <SingleItem
                    key={item.id}
                    item={item}
                    removeItemFromCart={removeItemFromCart}
                    isLast={index === cartItems.length - 1}
                  />
                ))
              ) : (
                <EmptyCart />
              )}
            </div>
          </div>

          {cartItems.length > 0 && (
            <div className="swiss-cart-drawer__footer">
              <div className="swiss-cart-drawer__subtotal">
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString("en-IN")}</span>
              </div>

              <div className="swiss-cart-drawer__actions">
                <Link
                  href="/cart"
                  onClick={closeCartModal}
                  className="swiss-cart-drawer__action-btn"
                >
                  View Cart
                </Link>
                <Link
                  href="/checkout"
                  onClick={closeCartModal}
                  className="swiss-cart-drawer__action-btn"
                >
                  Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default CartSidebarModal;
