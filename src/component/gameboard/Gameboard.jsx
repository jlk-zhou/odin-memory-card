import { Card } from "../card/Card";

import { createPokemons } from "./factory";
import { initPokemonsList } from "./pokemons";
import { useState } from "react";

import "./style.css";

export function Gameboard({ cards, handleClick }) {
  return (
    <div className="cards">
      {cards.map((card) => (
        <Card
          key={card.uuid}
          id={card.uuid}
          pokemonName={card.pokemonName}
          flipped={card.flipped}
          handleClick={handleClick}
        />
      ))}
    </div>
  );
}
