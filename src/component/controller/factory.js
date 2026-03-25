import { createPokemons } from "../gameboard/factory.js";
import { initPokemonsList } from "../gameboard/pokemons.js";

const gameStarter = (context) => {
  return {
    startNewGame: () => {
      context.psa = "Try not to catch the same Pokémon twice! ";
      context.status = "inGame";
    },
  };
};

const moveMaker = (context) => {
  return {
    move: () => {
      context.pokemons.shuffle();
      // if (context.status === "inGame") {
      //   const card = context.pokemons.cards.find((card) => card.uuid === uuid);
      //   if (card.flipped === false) {
      //     card.flip();
      //     context.pokemons.shuffle();
      //     context.yourScore += 1;
      //   } else {
      //     console.log("Try again! ");
      //   }
      // }
    },
  };
};

const winChecker = (context) => {
  return {
    checkWin: () => {
      if (context.pokemons.cards.every((card) => card.flipped === true)) {
        context.psa = "You Win! ";
        context.status = "gameOver";
      }
    },
  };
};

export const createController = () => {
  const pokemons = createPokemons({ list: initPokemonsList });

  let psa = "Try not to catch the same Pokemon twice! ";
  let status = "inGame";
  let yourScore = 0;
  let bestScore = 0;

  const context = { pokemons, psa, status, yourScore, bestScore };

  return {
    pokemons,
    psa,
    status,
    yourScore,
    bestScore,
    ...gameStarter(context),
    ...moveMaker(context),
    ...winChecker(context),
  };
};
