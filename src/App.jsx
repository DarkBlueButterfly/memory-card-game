import { useEffect, useState } from "react";
import { processData, randomIndex } from "./helper";
import { Header, ScoreBoard } from "./components/Header";
import { Pokemon } from "./components/Cards";
import { Body } from "./components/Body";

function App() {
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
      console.log("You lose"); // add lose prompt!
      setFound([]);
      setScore(0);
    } else {
      shuffleCards();
      setFound([...found, id]);
      AddScore();
      console.log(found);
    }

    if (pokemon.length - 1 === found.length) {
      console.log("You won!!!"); // add win prompt!!!
    }
  };

  // console.log(array);
  // console.log(pokemon);

  return (
    <>
      <div>
        <Header>
          <div>
            <button onClick={() => handleGenerate(5)}>Easy</button>
            <button onClick={() => handleGenerate(10)}>Medium</button>
            <button onClick={() => handleGenerate(20)}>Hard</button>
          </div>
        </Header>
        <ScoreBoard>
          <div>
            <div>Score: {score}</div>
            <div>Best Score {highScore}</div>
          </div>
        </ScoreBoard>
        <Body>
          {pokemon.map((poke) => {
            return (
              <Pokemon
                key={poke.id}
                pokemon={poke}
                onClick={() => handleShuffle(poke.id)}
              />
            );
          })}
        </Body>
      </div>
    </>
  );
}

export default App;
