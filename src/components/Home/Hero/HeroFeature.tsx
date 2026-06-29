import React from "react";

const featureData = [
  {
    title: "Free Shipping",
    description: "On orders above ₹499",
  },
  {
    title: "Easy Returns",
    description: "7-day return policy",
  },
  {
    title: "Secure Payments",
    description: "UPI, cards & more",
  },
  {
    title: "All-India Support",
    description: "We're here to help",
  },
];

const HeroFeature = () => {
  return (
    <div className="swiss-hero__features">
      <div className="swiss-hero__features-grid">
        {featureData.map((item, index) => (
          <div key={item.title} className="swiss-hero__feature">
            <span className="swiss-hero__feature-num">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3 className="swiss-hero__feature-title">{item.title}</h3>
              <p className="swiss-hero__feature-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroFeature;
