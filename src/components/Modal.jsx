function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>
          X
        </button>
        {children}
      </div>
    </div>
  );
}

export const Start = ({ isOpen, setIsOpen, result, children }) => {
  return (
    <>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        {result === "start" && (
          <>
            <h2>Choose a Difficulty!</h2>
          </>
        )}
        {result === "win" && (
          <>
            <h2>🎉 You Win!</h2>
            <p>Great job! Think you can catch them all?</p>
          </>
        )}

        {result === "lose" && (
          <>
            <h2>Oh no! You already caught this Pokémon...</h2>
            <p>Try again?</p>
          </>
        )}
        <br />

        {children}
      </Modal>
    </>
  );
};
