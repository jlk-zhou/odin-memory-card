import { MdOutlineRestartAlt } from "react-icons/md";

import "./style.css";

export function Scoreboard() {
  return (
    <div className="scoreboard bitcount-single">
      <h1 className="game-name ">Pokemon Memory Card</h1>
      <div className="scores">
        <p>Your Score:8</p>
        <p>Best Score:8</p>
      </div>
      <div className="psa">
        <p className="win-message">You Win! </p>
        <button className="restart">
          <MdOutlineRestartAlt className="restart-icon"/>
        </button>
      </div>
    </div>
  );
}
