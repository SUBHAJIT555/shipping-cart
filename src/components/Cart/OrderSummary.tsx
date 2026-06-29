import { selectTotalPrice } from "@/redux/features/cart-slice";
import { useAppSelector } from "@/redux/store";
import React from "react";
import { useSelector } from "react-redux";
import Link from "next/link";

const OrderSummary = () => {
  const cartItems = useAppSelector((state) => state.cartReducer.items);
  const totalPrice = useSelector(selectTotalPrice);

  return (
    <div className="swiss-cart-page-summary">
      <div className="swiss-cart-page-summary__head">Order Summary</div>

      <div className="swiss-cart-page-summary__body">
        {cartItems.map((item) => (
          <div key={item.id} className="swiss-cart-page-summary__row">
            <span className="swiss-cart-page-summary__row-label">{item.title}</span>
            <span>
              ₹{(item.discountedPrice * item.quantity).toLocaleString("en-IN")}
            </span>
          </div>
        ))}

        <div className="swiss-cart-page-summary__total">
          <span>Total</span>
          <span>₹{totalPrice.toLocaleString("en-IN")}</span>
        </div>

        <Link href="/checkout" className="swiss-cart-page-summary__checkout">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
};

export default OrderSummary;
