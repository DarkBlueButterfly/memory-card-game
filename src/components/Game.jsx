import { useEffect, useState } from "react";
import { randomIndex } from "../helper";
import { ScoreBoard } from "./Header";
import { Pokemon } from "./Cards";
import { Body } from "./Body";
import { Start } from "./Modal";

function Game({
  isOpen,
  setIsOpen,
  result,
  setResult,
  score,
  setScore,
  highScore,
  setHighScore,
  caught,
  kanto,
}) {
  const [array, setArray] = useState([]);
  const [pokemon, setPokemon] = useState([]);
  const [found, setFound] = useState([]);

  useEffect(() => {
    const fetchPokemon = () => {
      const fetch = kanto.filter((poke) => array.includes(poke.id));
      setPokemon(fetch);
    };

    fetchPokemon();
  }, [array, kanto]);

  const handleGenerate = (num) => {
    const data = randomIndex(num);
    setArray([]); // clear entries
    setPokemon([]);
    setFound([]);
    setArray(data);
    setIsOpen(false);
  };

  const shuffleCards = () => {
    setPokemon((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const AddScore = () => {
    const newScore = score + 1;
    setScore(newScore);

    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  const handleShuffle = (id) => {
    const updateFound = [...found, id];

    if (found.includes(id)) {
      endGame("lose");
      setFound([]);
      setScore(0);
    } else {
      shuffleCards();
      setFound(updateFound);
      AddScore();
      // console.log(updateFound); // check
      if (pokemon.length === updateFound.length) {
        endGame("win");
        caught(array);
      }
    }
  };

  const endGame = (outcome) => {
    setResult(outcome);
    setIsOpen(true);
  };

  return (
    <>
      <div>
        <ScoreBoard>
          <div>
            <div>Score: {score}</div>
            <div>Best Score: {highScore}</div>
          </div>
        </ScoreBoard>
        <Body>
          {pokemon.map((poke) => {
            return (
              <Pokemon
                key={poke.id}
                pokemon={poke}
                game={true}
                onClick={() => handleShuffle(poke.id)}
              />
            );
          })}
        </Body>
      </div>
      <Start isOpen={isOpen} setIsOpen={setIsOpen} result={result}>
        <div>
          <button
            onClick={() => {
              handleGenerate(5);
            }}
          >
            Easy
          </button>
          <button
            onClick={() => {
              handleGenerate(10);
            }}
          >
            Medium
          </button>
          <button
            onClick={() => {
              handleGenerate(20);
            }}
          >
            Hard
          </button>
        </div>
      </Start>
    </>
  );
}

export default Game;
