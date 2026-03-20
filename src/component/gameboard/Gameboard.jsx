import { pokemons } from "./pokemons";
import { Card } from "../card/Card";

import "./style.css";

export function Gameboard() {
  return (
    <div className="cards">
      {pokemons.map((pokemon) => (
        <Card key={pokemon.uuid} pokemonName={pokemon.name} />
      ))}
    </div>
  );
}
