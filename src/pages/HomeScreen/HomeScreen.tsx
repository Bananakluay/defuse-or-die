import { Link } from "react-router-dom";
import { startAudio } from "../../utils/sounds";
import "./HomeScreen.css";

type Props = {
  onStart: () => void;
};

function HomeScreen({ onStart }: Props) {
  const handleStart = () => {
    startAudio();
    onStart();
  };

  return (
    <div className="home-screen">
      <div className="home-box">
        <h1 className="title">Defuse Or Die</h1>

        <div className="button-container">
          <Link to="/game" className="play-button">
            <button onClick={handleStart}>PLAY GAME</button>
          </Link>

          <Link to="/manual" className="manual-button">
            <button>MANUAL</button>
          </Link>

          <a href="/manuel.pdf" download className="download-button">
            <button>
              <img
                src="/download-icon.png"
                alt="Download"
                className="download-image"
              />
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}

export default HomeScreen;

