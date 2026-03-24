const shuffler = (context) => {
  return {
    shuffle: () => {
      const array = context.list; 
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
      }
    },
  };
};

export const createPokemons = ({ list }) => {
  const context = { list };
  return {
    list: list,
    ...shuffler(context),
  };
};
