import { Card } from "../card/Card";
import { createPokemons } from "./factory";
import { initPokemonsList } from "./pokemons";
import { useState } from "react";

import "./style.css";

export function Gameboard() {
  const [pokemonsList, setPokemonsList] = useState(initPokemonsList);
  const pokemons = createPokemons({ list: initPokemonsList });

  function handleClick() {
    pokemons.shuffle();
    const nextList = [...pokemons.list]
    setPokemonsList(nextList);
  }

  return (
    <div className="cards">
      {pokemonsList.map((pokemon) => (
        <Card
          key={pokemon.uuid}
          pokemonName={pokemon.name}
          handleClick={handleClick}
        />
      ))}
    </div>
  );
}
