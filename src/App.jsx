import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import Game from "./components/Game";
import { Pokedex } from "./components/Pokedex";

function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [result, setResult] = useState("start");
  const [activeTab, setActiveTab] = useState("home");
  const [collection, setCollection] = useState(() => {
    try {
      const saved = localStorage.getItem("collection");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("collection", JSON.stringify(collection));
  }, [collection]);

  function caughtPokemon(caughtArr) {
    const caught = new Set(caughtArr);

    setCollection((prev) =>
      prev.map((poke) =>
        caught.has(poke.id) ? { ...poke, caught: true } : poke
      )
    );
  }

  return (
    <>
      <Header>
        <div className="header">
          <img
            className="head-img"
            src="/Poké_Ball.png"
            alt="Poké ball"
            onClick={() => {
              setResult("start");
              setIsOpen(true);
              setActiveTab("home");
            }}
          />
          {activeTab === "home" ? (
            <h1>Pokémon Memory Game</h1>
          ) : (
            <h1>Pokédex</h1>
          )}
          <img
            className="head-img"
            src="/Pokédex.png"
            alt="Pokédex"
            onClick={() => {
              setResult("start");
              setIsOpen(true);
              setActiveTab("pokedex");
            }}
          />
        </div>
      </Header>

      {activeTab === "home" && (
        <Game
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          result={result}
          setResult={setResult}
          caught={caughtPokemon}
        />
      )}
      {activeTab === "pokedex" && (
        <Pokedex collection={collection} setCollection={setCollection} />
      )}
    </>
  );
}

export default App;
