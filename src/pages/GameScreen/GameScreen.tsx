import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Bomb from "../../module/Bomb/Bomb";
import ResultScreen from "../ResultScreen/ResultScreen";
import "./GameScreen.css";
import { playSoundAndWait } from "../../utils/sounds";

type Props = {
  onEnd: (outcome: "win" | "lose") => void;
};

function GameScreen({ onEnd }: Props) {
  const navigate = useNavigate();

  const [exploding, setExploding] = useState(false);
  const [flash, setFlash] = useState(false);
  const [outcome, setOutcome] = useState<"win" | "lose" | null>(null);

  const handleExplode = async () => {
    if (exploding) return;

    setExploding(true);

    const soundPromise = playSoundAndWait("explode");

    setTimeout(() => {
      setFlash(true);
    }, 3000);

    await soundPromise;

    onEnd("lose");
    setOutcome("lose");
  };

  const handleDefuse = () => {
    onEnd("win");
    setOutcome("win");
  };

  const handleRestart = () => {
    setExploding(false);
    setFlash(false);
    setOutcome(null);
  };

  const handleHome = () => {
    navigate("/");
  };

  if (outcome !== null) {
    return (
      <ResultScreen
        outcome={outcome}
        onRestart={handleRestart}
        onHome={handleHome}
      />
    );
  }

  return (
    <>
      <Bomb onDefuse={handleDefuse} onExplode={handleExplode} />

      {flash && <div className="flash-screen" />}
    </>
  );
}

export default GameScreen;
