import React from "react";

import Header from "./components/Header";
import Content from "./components/Content";
import ImageBlock from "./components/Image";
import GoodsGallery from "./components/GoodsGallery";

export default function App() {
  return (
    <div className="container">
      <Header />

      <div className="section">
        <Content />
      </div>

      <div className="section">
        <ImageBlock />
      </div>

      <div className="section">
        <GoodsGallery />
      </div>
    </div>
  );
}
