import { Rules } from "./Rules";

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
        {result === "rules" && <Rules />}
        {result === "start" && (
          <>
            <h2>Choose a Difficulty!</h2>
          </>
        )}
        {result === "win" && (
          <>
            <h2>🎉 Great job! 🎉</h2>
            <p>Think you can catch them all?</p>
          </>
        )}

        {result === "lose" && (
          <>
            <h2>Oh no! You already caught this Pokémon...</h2>
            <p>
              <strong>Hint:</strong> Just close out if you want to try this
              group again!
            </p>
            <p>Or try another difficulty?</p>
          </>
        )}
        <br />

        {children}
      </Modal>
    </>
  );
};

export const Warn = ({ isOpen, setIsOpen, result, children }) => {
  return (
    <>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        {result === "warn" && (
          <div className="warning">
            <h2>Warning</h2>
            <p>
              This will clear all the Pokémon you have caught in your
              collection.
            </p>
            <p>This will also reset your High Score.</p>
          </div>
        )}
        <div>
          <button onClick={() => setIsOpen(false)}>Cancel</button>
          {children}
        </div>
      </Modal>
    </>
  );
};
