export function Header({ children }) {
  return (
    <div>
      {children}
      <p>How to play: See how many unique pokemon you catch!</p>
    </div>
  );
}

export const ScoreBoard = ({ children }) => {
  return <>{children}</>;
};
