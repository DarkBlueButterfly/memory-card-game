export function Pokemon({ pokemon, onClick, caught = false, game = false }) {
  return (
    <div
      className={`card ${caught ? "caught" : "missing"} ${game ? "" : "dex"}`}
      onClick={onClick}
    >
      <img src={pokemon.image} alt={pokemon.name} />
      <h1>{pokemon.name}</h1>
    </div>
  );
}
