import { useState, useEffect } from "react";
import { createCard } from "./factory";

import "./style.css";

export function Card({ pokemonName, id, handleClick }) {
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
    <button className="card" id={id} onClick={handleClick}>
      <img src={imageURL} alt={card.pokemonName} />
    </button>
  );
}
