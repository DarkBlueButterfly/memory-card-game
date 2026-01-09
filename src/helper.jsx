// create array 1 - 151
export const kantoPoke = Array(151)
  .fill()
  .map((_, i) => i + 1);

// randomize Pokémon
export const randomIndex = (count) => {
  const numSet = new Set();
  while (numSet.size < count) {
    numSet.add(Math.floor(Math.random() * (151 - 1 + 1)) + 1);
  }

  return [...numSet];
};

// Process data
export function processData(result) {
  let id = result.id;
  let name = result.name;
  let image = result.sprites.other.dream_world.front_default;

  name = capitalize(name);

  return {
    id,
    name,
    image,
    caught: false,
  };
}

function capitalize(str) {
  const firstLetter = str.charAt(0).toUpperCase();
  const rest = str.slice(1);
  return firstLetter + rest;
}
