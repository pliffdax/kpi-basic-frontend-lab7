import React, { useState } from "react";

export default function ImageBlock() {
  const step = 50;
  const maxWidth = 1000;
  const minWidth = 200;

  const [width, setWidth] = useState(700);
  const [imagesCount, setImagesCount] = useState(1);

  const src = `${process.env.PUBLIC_URL}/bansko.jpg`;

  const addImage = () => setImagesCount((c) => c + 1);

  const increase = () => {
    if (imagesCount <= 0) return;
    setWidth((w) => (w + step <= maxWidth ? w + step : w));
  };

  const decrease = () => {
    if (imagesCount <= 0) return;
    setWidth((w) => (w - step >= minWidth ? w - step : w));
  };

  const removeLast = () => setImagesCount((c) => (c > 0 ? c - 1 : 0));

  return (
    <section>
      <div id="image-container">
        {Array.from({ length: imagesCount }).map((_, idx) => (
          <img
            key={idx}
            src={src}
            alt="Гірськолижний курорт Банско"
            width={width}
            style={{ display: "block", marginTop: idx === 0 ? 0 : 12 }}
          />
        ))}
      </div>

      <div className="image-controls">
        <button onClick={addImage}>Додати</button>
        <button onClick={increase}>Збільшити</button>
        <button onClick={decrease}>Зменшити</button>
        <button onClick={removeLast}>Видалити</button>
      </div>
    </section>
  );
}
