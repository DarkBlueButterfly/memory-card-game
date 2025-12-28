export function Pokemon({ pokemon, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img src={pokemon.image} alt={pokemon.name} />
      <h1>{pokemon.name}</h1>
    </div>
  );
}
