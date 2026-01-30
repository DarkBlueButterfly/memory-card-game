import { useEffect, useState } from "react";
import Icon from "@mdi/react";
import { mdiCloseBoxOutline, mdiThemeLightDark } from "@mdi/js";
import { kantoPoke, processData } from "./helper";
import useTheme from "./hooks/useTheme";
import { Banner } from "./components/Banner";
import { Header } from "./components/Header";
import Dropdown from "./components/Dropdown";
import Game from "./components/Game";
import { Pokedex } from "./components/Pokedex";
import { Congrats } from "./components/Congrats";
import { Footer } from "./components/Footer";
import { Warn } from "./components/Modal";

function App() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(true);
  const [warnIsOpen, setWarnIsOpen] = useState(false); // for warning
  const [result, setResult] = useState("rules");
  const [activeTab, setActiveTab] = useState("home");
  const [score, setScore] = useState(0);

  const [highScore, setHighScore] = useState(() => {
    return Number(localStorage.getItem("highScore")) || 0;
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
              res.json(),
            ),
          ),
        );

        const processed = response.map(processData);
        // console.log(processed); // doesn't show if there's localstorage!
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
        caught.has(poke.id) ? { ...poke, caught: true } : poke,
      ),
    );
  };

  const reset = () => {
    localStorage.removeItem("collection");
    setCollection(structuredClone(kanto)); // set clone!
    setScore(0);
    localStorage.removeItem("highScore");
    setHighScore(0);
    // console.log(kanto); // check
  };

  return (
    <>
      <Header>
        <Banner>
          <Dropdown>
            <p
              onClick={() => {
                setResult("start");
                setIsOpen(true);
                setActiveTab("home");
              }}
            >
              Game
            </p>
            <p
              onClick={() => {
                setResult("start");
                setIsOpen(true);
                setActiveTab("pokedex");
              }}
            >
              Pokedex
            </p>
            <p
              onClick={() => {
                setResult("rules");
                setIsOpen(true);
                setActiveTab("home");
              }}
            >
              How to Play
            </p>
          </Dropdown>
          <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            <Icon path={mdiThemeLightDark} size={1} />
          </button>
        </Banner>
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
          {activeTab === "home" && <h1>Pokémon Memory Game</h1>}
          {activeTab === "pokedex" && <h1>Pokédex</h1>}
          {activeTab === "celebrate" && <h1>Let's Celebrate!</h1>}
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
          kanto={kanto}
        />
      )}
      {activeTab === "pokedex" && (
        <Pokedex collection={collection} setActiveTab={setActiveTab} />
      )}
      {activeTab === "celebrate" && (
        <Congrats>
          <button
            onClick={() => {
              setResult("warn");
              setWarnIsOpen(true);
            }}
          >
            Reset Collection
          </button>
        </Congrats>
      )}
      <Footer>
        <button
          onClick={() => {
            setResult("warn");
            setWarnIsOpen(true);
          }}
        >
          <Icon path={mdiCloseBoxOutline} size={1} />
        </button>
        <Warn isOpen={warnIsOpen} setIsOpen={setWarnIsOpen} result={result}>
          <button
            onClick={() => {
              reset();
              setWarnIsOpen(false);
            }}
          >
            Reset Collection
          </button>
        </Warn>
      </Footer>
    </>
  );
}

export default App;
