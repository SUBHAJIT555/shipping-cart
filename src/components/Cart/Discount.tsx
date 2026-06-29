import React from "react";

const Discount = () => {
  return (
    <div className="swiss-cart-page-coupon">
      <div className="swiss-cart-page-coupon__head">Have a discount code?</div>

      <div className="swiss-cart-page-coupon__body">
        <form
          className="swiss-cart-page-coupon__form"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="text"
            name="coupon"
            id="coupon"
            placeholder="Enter coupon code"
            className="swiss-cart-page-coupon__input"
          />
          <button type="submit" className="swiss-cart-page-coupon__btn">
            Apply Code
          </button>
        </form>
      </div>
    </div>
  );
};

export default Discount;
