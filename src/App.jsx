import { Gameboard } from "./component/gameboard/Gameboard";
import { Scoreboard } from "./component/scoreboard/Scoreboard";
import { createController } from "./component/controller/factory";
import { useState } from "react";

import "./App.css";

function App() {
  const controller = createController();

  const [yourScore, setYourScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [psaMessage, setPsaMessage] = useState(
    "Try not to catch the same Pokemon twice! ",
  );
  const [status, setStatus] = useState("inGame");

  const [cards, setCards] = useState(controller.pokemons.cards);

  function handleClick(e) {
    if (status === "inGame") {
      const flippedCardsId = [];
      cards.forEach((card) => {
        if (card.flipped === true) {
          flippedCardsId.push(card.uuid);
        }
      });

      if (flippedCardsId.includes(e.currentTarget.id)) {
        setPsaMessage("Try Again! ");
        setStatus("gameOver");
      } else {
        controller.move(e.currentTarget.id);
        const flippedCard = cards.find(
          (card) => card.uuid === e.currentTarget.id,
        );
        flippedCard.flipped = true;
        flippedCardsId.push(flippedCard.uuid); 
        if (bestScore === yourScore) {
          setBestScore(bestScore + 1);
        }
        setYourScore(yourScore + 1);

        if (flippedCardsId.length === 8) {
          setPsaMessage("You Win! ");
          setStatus("gameOver");
        }

        setCards([...controller.pokemons.cards]);
      }
    }
  }

  function handleRestart() {
    setYourScore(0); 
    setPsaMessage("Try not to catch the same Pokemon twice! "); 
    setStatus("inGame"); 
    controller.pokemons.cards.forEach(card => card.flipped = false); 
    controller.pokemons.shuffle(); 
    setCards([...controller.pokemons.cards]); 
  }

  return (
    <>
      <Scoreboard
        yourScore={yourScore}
        bestScore={bestScore}
        psaMessage={psaMessage}
        status={status}
        handleRestart={handleRestart}
      />
      <Gameboard cards={cards} handleClick={handleClick} />
    </>
  );
}

export default App;
