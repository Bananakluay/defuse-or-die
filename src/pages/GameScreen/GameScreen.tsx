import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Bomb from "../../module/Bomb/Bomb";
import "./GameScreen.css";
import { playSoundAndWait } from "../../utils/sounds";

type Props = {
  onEnd: (outcome: "win" | "lose") => void;
};

function GameScreen({ onEnd }: Props) {
  const navigate = useNavigate();

  const [exploding, setExploding] = useState(false);
  const [flash, setFlash] = useState(false);

  const goHome = async () => {
    if (exploding) return;

    setExploding(true);

    const soundPromise = playSoundAndWait("explode");

    setTimeout(() => {
      setFlash(true);
    }, 3000);

    await soundPromise;

    onEnd("lose");
    navigate("/");
  };

  const handleDefuse = () => {
    onEnd("win");
    navigate("/");
  };

  return (
    <>
      <Bomb onDefuse={handleDefuse} onExplode={goHome} />

      {flash && <div className="flash-screen" />}
    </>
  );
}

export default GameScreen;

