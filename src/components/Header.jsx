export function Header({ children }) {
  return (
    <div>
      {children}
      <p>
        <strong>How to play:</strong> See how many unique Pokémon in this group
        you can catch!
      </p>
    </div>
  );
}

export const ScoreBoard = ({ children }) => {
  return <>{children}</>;
};
