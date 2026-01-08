import { useEffect, useState } from "react";
import { processData, randomIndex } from "../helper";
import { ScoreBoard } from "./Header";
import { Pokemon } from "./Cards";
import { Body } from "./Body";
import { Start } from "./Modal";

function Game({ isOpen, setIsOpen, result, setResult, caught }) {
  const [array, setArray] = useState([]);
  const [pokemon, setPokemon] = useState([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [found, setFound] = useState([]);

  useEffect(() => {
    const fetchPokemon = async () => {
      const response = await Promise.all(
        array.map((num) =>
          fetch(`https://pokeapi.co/api/v2/pokemon/${num}`).then((res) =>
            res.json()
          )
        )
      );

      response.map((res) => {
        let processed = processData(res);
        console.log(processed); // check
        setPokemon((prev) => [...prev, processed]);
      });
    };

    fetchPokemon();
  }, [array]);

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
    if (found.includes(id)) {
      console.log("You lose");
      endGame("lose");
      setFound([]);
      setScore(0);
    } else {
      shuffleCards();
      setFound([...found, id]);
      AddScore();
      console.log(found); // check
    }

    if (pokemon.length - 1 === found.length) {
      console.log("You won!!!");
      endGame("win");
      caught(array);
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
