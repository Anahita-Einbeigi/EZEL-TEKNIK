import { useState } from "react";

export interface CarouselCard {
  title: string;
  text: string;
  image?: string;
}

interface CardCarouselProps {
  cards: CarouselCard[];
}

export default function CardCarousel({ cards }: CardCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((prev) => (prev - 1 + cards.length) % cards.length);
  const next = () => setActiveIndex((prev) => (prev + 1) % cards.length);

  const getPosition = (index: number) => {
    if (index === activeIndex) return "center";
    if (index === (activeIndex + 1) % cards.length) return "right";
    if (index === (activeIndex - 1 + cards.length) % cards.length) return "left";
    return "hidden";
  };

  return (
    <div className="card-carousel">
      <div className="card-carousel-track">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`card-carousel-card ${getPosition(index)}`}
            onClick={() => setActiveIndex(index)}
          >
            {card.image && <img src={card.image} alt={card.title} />}
            <div className="card-carousel-body">
              <h5>{card.title}</h5>
              <p>{card.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card-carousel-controls">
        <button onClick={prev}>‹</button>
        <button onClick={next}>›</button>
      </div>
    </div>
  );
}
