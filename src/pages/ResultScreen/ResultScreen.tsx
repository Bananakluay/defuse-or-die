import "./ResultScreen.css";

type Props = {
  outcome: "win" | "lose";
  onRestart: () => void;
  onHome: () => void;
};

function ResultScreen({ outcome, onRestart, onHome }: Props) {
  return (
    <div className="result-box">
      <h1>{outcome === "win" ? "YOU WIN!" : "GAME OVER"}</h1>

      <div className="result-buttons">
        <button onClick={onRestart}>PLAY AGAIN</button>
        <button className="menu-button" onClick={onHome}>
          GO TO MENU
        </button>
      </div>
    </div>
  );
}

export default ResultScreen;
