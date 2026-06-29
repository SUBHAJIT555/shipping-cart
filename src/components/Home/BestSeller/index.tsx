import React from "react";
import Link from "next/link";
import { Product } from "@/types/product";
import BestSellerCard from "./BestSellerCard";

interface BestSellerProps {
  products: Product[];
}

const BestSeller = ({ products }: BestSellerProps) => {
  return (
    <section className="swiss-best-seller">
      <div className="swiss-best-seller__inner">
        <div className="swiss-best-seller__head">
          <div>
            <span className="swiss-best-seller__label">This Month</span>
            <h2 className="swiss-best-seller__title">Best Sellers</h2>
            <p className="swiss-best-seller__desc">
              Customer favorites across electronics, books, stationery, and fashion
              — tried, trusted, and top-rated.
            </p>
          </div>

          <Link href="/shop" className="swiss-best-seller__cta">
            View All
          </Link>
        </div>

        <div className="swiss-best-seller__grid">
          {products.map((item, index) => (
            <BestSellerCard item={item} index={index} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
