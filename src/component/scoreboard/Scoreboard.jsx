import { MdOutlineRestartAlt } from "react-icons/md";
import "./style.css";

export function Scoreboard({ yourScore, bestScore, psaMessage, status, handleRestart }) {
  return (
    <div className="scoreboard bitcount-single">
      <h1 className="game-name ">Pokemon Memory Card</h1>
      <div className="scores">
        <p>Your Score:{yourScore}</p>
        <p>Best Score:{bestScore}</p>
      </div>
      <div className="psa">
        <p className="message">{psaMessage}</p>
        {status === "gameOver" && (
          <button className="restart" onClick={handleRestart}>
            <MdOutlineRestartAlt className="restart-icon" />
          </button>
        )}
      </div>
    </div>
  );
}
