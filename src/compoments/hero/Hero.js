import React from "react";

const Hero = () => {
  const dataList = ["woman's fashion", "men's fashion", "kids' fashion"];
  return (
    <div className="hero-section">
      <div className="hero-main-left">
        {dataList.map((item, index) => (
          <div className="hero-item" key={index}>
            <p>{item}</p>
          </div>
        ))}
      </div>
      <div className="hero-right">
        <div className="hero-right-left">
          <h3>Featured Products</h3>
          <p>New arrivals</p>
          <p>Best sellers</p>
          <p>Special offers</p>
        </div>
        <div className="hero-right-right">
          <p>iphone 14 series</p>
          <h2>up to 10% off voucher</h2>
          <button>Shop Now!</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
