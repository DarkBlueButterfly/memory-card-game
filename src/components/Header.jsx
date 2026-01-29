export function Header({ children }) {
  return (
    <div>
      {children}
      <p>
        <strong>How to play:</strong> See how many unique Pokémon in each group
        you can catch!
      </p>
      <p>
        <strong>Hint:</strong> Tap the Pokéball to start catching! Or tap the
        Pokédex to check your collection!
      </p>
    </div>
  );
}

export const ScoreBoard = ({ children }) => {
  return <>{children}</>;
};
