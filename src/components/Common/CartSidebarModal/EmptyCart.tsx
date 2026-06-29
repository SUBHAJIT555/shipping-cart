import React from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartModalContext } from "@/app/context/CartSidebarModalContext";

const EmptyCart = () => {
  const { closeCartModal } = useCartModalContext();

  return (
    <div className="swiss-cart-drawer__empty">
      <div className="swiss-cart-drawer__empty-icon" aria-hidden>
        <ShoppingBag className="size-7" strokeWidth={1.5} />
      </div>
      <h3 className="swiss-cart-drawer__empty-title">Your cart is empty</h3>
      <p className="swiss-cart-drawer__empty-text">
        Browse our collections and add items you love — they&apos;ll show up
        here.
      </p>
      <Link
        href="/shop"
        onClick={closeCartModal}
        className="swiss-cart-drawer__empty-cta"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default EmptyCart;
