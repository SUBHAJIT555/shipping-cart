import React from "react";
import Link from "next/link";
import { Product } from "@/types/product";
import NewArrivalCard from "./NewArrivalCard";

interface NewArrivalProps {
  products: Product[];
}

const NewArrival = ({ products }: NewArrivalProps) => {
  return (
    <section className="swiss-new-arrivals">
      <div className="swiss-new-arrivals__inner">
        <div className="swiss-new-arrivals__head">
          <div>
            <span className="swiss-new-arrivals__label">This Week&apos;s</span>
            <h2 className="swiss-new-arrivals__title">New Arrivals</h2>
            <p className="swiss-new-arrivals__desc">
              Fresh picks just landed — preview, wishlist, or add to cart directly
              from the grid.
            </p>
          </div>

          <Link href="/shop" className="swiss-new-arrivals__cta">
            View All
          </Link>
        </div>

        <div className="swiss-new-arrivals__grid">
          {products.map((item, index) => (
            <NewArrivalCard item={item} index={index} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewArrival;
