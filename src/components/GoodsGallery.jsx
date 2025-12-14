import React, { useMemo } from "react";
import GoodsCard from "./GoodsCard";

function makeProductImage(label) {
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='600' height='360'>
      <rect width='100%' height='100%' fill='#f0f0f0'/>
      <text x='50%' y='50%' text-anchor='middle' dominant-baseline='middle'
        font-size='34' font-family='Arial' fill='#222'>${label}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export default function GoodsGallery() {
  const goods = [
    { id: 1, title: "Механічна клавіатура", price: "2 499 грн", img: `${process.env.PUBLIC_URL}/products/keyboard.jpg` },
    { id: 2, title: "Ігрова мишка", price: "1 299 грн", img: `${process.env.PUBLIC_URL}/products/mouse.jpg` },
    { id: 3, title: "Навушники з мікрофоном", price: "1 799 грн", img: `${process.env.PUBLIC_URL}/products/headset.jpg` },
    { id: 4, title: 'Монітор 24"', price: "5 999 грн", img: `${process.env.PUBLIC_URL}/products/monitor.jpg` },
    { id: 5, title: "SSD 1TB", price: "3 199 грн", img: `${process.env.PUBLIC_URL}/products/ssd.jpg` },
    { id: 6, title: "Геймпад", price: "1 499 грн", img: `${process.env.PUBLIC_URL}/products/gamepad.jpg` },
  ];


  return (
    <section>
      <h3>Галерея товарів</h3>
      <div className="gallery">
        {goods.map((g, i) => (
          <GoodsCard key={i} img={g.img} title={g.title} price={g.price} />
        ))}
      </div>
    </section>
  );
}
