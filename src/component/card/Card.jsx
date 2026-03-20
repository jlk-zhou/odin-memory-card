import { useState, useEffect } from "react";
import { createCard } from "./factory";

import "./style.css";

export function Card({ pokemonName }) {
  const card = createCard({ pokemonName: pokemonName});
  const [imageURL, setImageURL] = useState(null);

  useEffect(() => {
    let ignore = false;
    card.getImage().then((result) => {
      if (!ignore) {
        setImageURL(result);
      }
    });
    return () => {
      ignore = true;
    };
  }, [card, imageURL]);

  return (
    <div className="card">
      <img src={imageURL} alt={card.pokemonName} />
    </div>
  );
}
