import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { kantoPoke, processData } from "./helper";
import Game from "./components/Game";
import { Pokedex } from "./components/Pokedex";

function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [result, setResult] = useState("start");
  const [activeTab, setActiveTab] = useState("home");
  const [score, setScore] = useState(0);

  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem("highScore");
    return saved ? Number(saved) : 0;
  });

  const [kanto, setKanto] = useState(() => {
    try {
      const saved = localStorage.getItem("kanto");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [collection, setCollection] = useState(() => {
    try {
      const saved = localStorage.getItem("collection");
      return saved ? JSON.parse(saved) : structuredClone(kanto);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const fetchPokemon = async () => {
      const storedData = localStorage.getItem("collection");

      if (storedData && kanto.length !== 0) {
        setCollection(JSON.parse(storedData));
      } else {
        const response = await Promise.all(
          kantoPoke.map((num) =>
            fetch(`https://pokeapi.co/api/v2/pokemon/${num}`).then((res) =>
              res.json()
            )
          )
        );

        const processed = response.map(processData);
        console.log(processed); // doesn't show if there's localstorage!
        localStorage.setItem("collection", JSON.stringify(processed));
        localStorage.setItem("kanto", JSON.stringify(processed));
        setKanto(processed); // setup for reset
        setCollection(structuredClone(processed));
      }
    };

    fetchPokemon();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem("collection", JSON.stringify(collection));
  }, [collection]);

  useEffect(() => {
    const savedHighScore = Number(localStorage.getItem("highScore")) || 0;

    if (score > savedHighScore) {
      setHighScore(score);
      localStorage.setItem("highScore", score.toString());
    }
  }, [score, highScore]);

  const caughtPokemon = (caughtArr) => {
    const caught = new Set(caughtArr);

    setCollection((prev) =>
      prev.map((poke) =>
        caught.has(poke.id) ? { ...poke, caught: true } : poke
      )
    );
  };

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
          score={score}
          setScore={setScore}
          highScore={highScore}
          setHighScore={setHighScore}
          caught={caughtPokemon}
        />
      )}
      {activeTab === "pokedex" && (
        <Pokedex
          collection={collection}
          setCollection={setCollection}
          setScore={setScore}
          setHighScore={setHighScore}
          kanto={kanto}
        />
      )}
    </>
  );
}

export default App;
