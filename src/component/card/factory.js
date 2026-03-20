const flipper = (context) => {
  return {
    flip: () => (context.flipped = true),
  };
};

const imageGetter = (context) => {
  return {
    getImage: async () => {
      const request = new Request(
        `https://pokeapi.co/api/v2/pokemon/${context.pokemonName}/`,
      );

      const response = await fetch(request).then((response) => {
        if (response.status !== 200) {
          throw new Error("Error fetching pokemon data. ");
        }
        return response.json();
      });

      return response.sprites.other["official-artwork"].front_shiny;
    },
  };
};

export const createCard = ({ pokemonName }) => {
  let flipped = false;
  const context = { pokemonName, flipped };

  return {
    pokemonName: pokemonName,
    flipped: flipped,
    ...imageGetter(context),
    ...flipper(context),
  };
};
