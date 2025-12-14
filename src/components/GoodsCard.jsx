import React from "react";

export default function GoodsCard({ img, title, price }) {
  return (
    <div className="goods-card">
      <img className="goods-image" src={img} alt={title} />
      <h3 className="goods-title">{title}</h3>
      <p className="goods-price">{price}</p>
    </div>
  );
}
