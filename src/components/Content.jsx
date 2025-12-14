import React from "react";

export default class Content extends React.Component {
  state = {
    highlightP1: false,
    highlightP2: false
  };

  toggle = (key) => {
    this.setState((prev) => ({ [key]: !prev[key] }));
  };

  render() {
    const { highlightP1, highlightP2 } = this.state;

    return (
      <main>
        <p
          className={highlightP1 ? "highlight" : ""}
          onClick={() => this.toggle("highlightP1")}
          style={{ cursor: "pointer" }}
        >
          Місце народження: 14 липня 2006 року, м. Київ.
        </p>

        <p
          className={highlightP2 ? "highlight" : ""}
          onClick={() => this.toggle("highlightP2")}
          style={{ cursor: "pointer" }}
        >
          Освіта: Ліцей № 20 Оболонського району м. Києва.
        </p>

        <h3>Хобі:</h3>
        <ul>
          <li>Калістеніка</li>
          <li>Розтяжка</li>
          <li>Написання коду</li>
          <li>Комп’ютерні ігри</li>
        </ul>

        <h3>Улюблені фільми:</h3>
        <ol>
          <li>«Інтерстеллар»</li>
          <li>«Вартові Галактики»</li>
          <li>«Джентльмени»</li>
          <li>«Темний лицар»</li>
        </ol>

        <h3>Банско — улюблене місто</h3>

        <p>
          <strong>Банско</strong> — гірське місто та відомий зимовий курорт у
          Болгарії.
        </p>

        <p>
          Офіційний туристичний портал міста: {" "}
          <a href="https://www.banskobg.com/" target="_blank" rel="noreferrer">
            banskobg.com
          </a>
        </p>
      </main>
    );
  }
}
