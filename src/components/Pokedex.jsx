import { Body } from "./Body";
import { Pokemon } from "./Cards";

export function Pokedex({ collection, setActiveTab }) {
  const count = collection.reduce((acc, current) => acc + current.caught, 0);

  return (
    <>
      <div>
        <div>You've caught: {count} / 151 Pokémon! </div>
        {/* test at low number */}
        {count > 150 && (
          <>
            <button onClick={() => setActiveTab("celebrate")}>
              🎉 Let's celebrate! 🎉
            </button>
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
