import { useEffect } from "react";
import { processData } from "../helper";
import { Body } from "./Body";
import { Pokemon } from "./Cards";

export function Pokedex({ collection, setCollection }) {
  // creates array 1 - 151
  const kantoPoke = Array(151)
    .fill()
    .map((_, i) => i + 1);

  useEffect(() => {
    const fetchPokemon = async () => {
      const storedData = localStorage.getItem("collection");

      if (storedData) {
        setCollection(JSON.parse(storedData));
      } else {
        const response = await Promise.all(
          kantoPoke.map((num) =>
            fetch(`https://pokeapi.co/api/v2/pokemon/${num}`).then((res) =>
              res.json()
            )
          )
        );

        const processed = response.map(processData);
        console.log(processed); // doesn't show if there's localstorage!
        localStorage.setItem("collection", JSON.stringify(processed));
        setCollection(processed);
      }
    };

    fetchPokemon();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // eslint error...?

  const count = collection.reduce((acc, current) => acc + current.caught, 0);

  return (
    <>
      <div>
        <div>You've caught: {count} / 151! </div>
        <Body>
          {collection.map((poke) => {
            return (
              <Pokemon
                key={poke.id}
                pokemon={poke}
                // onClick={console.log(poke)}
                caught={poke.caught}
              />
            );
          })}
        </Body>
      </div>
    </>
  );
}
