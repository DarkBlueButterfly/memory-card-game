import { Body } from "./Body";
import { Pokemon } from "./Cards";

export function Pokedex({
  collection,
  setCollection,
  setScore,
  setHighScore,
  kanto,
}) {
  const count = collection.reduce((acc, current) => acc + current.caught, 0);

  const reset = () => {
    localStorage.removeItem("collection");
    setCollection(structuredClone(kanto)); // set clone!
    setScore(0);
    localStorage.removeItem("highScore");
    setHighScore(0);
    console.log(kanto); // check
  };

  return (
    <>
      <div>
        <div>You've caught: {count} / 151 Pokémon! </div>
        {/* test at low number */}
        {count > 4 && (
          <>
            <h2>🎉 Congrats!! You've caught them all!!! 🎉</h2>
            <button onClick={() => reset()}>Reset Collection</button>
          </>
        )}
        <Body>
          {collection.map((poke) => {
            return (
              <Pokemon key={poke.id} pokemon={poke} caught={poke.caught} />
            );
          })}
        </Body>
      </div>
    </>
  );
}
