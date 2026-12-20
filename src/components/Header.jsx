
import { Brain, Trophy, Home } from "lucide-react";

function Header({ onHome, onLeaderboard }) {
  return (
    <header className="header">
      <div className="header-container">

        <button className="logo" onClick={onHome}>
          <div className="logo-icon">
            <Brain size={25} />
          </div>

          <h2>QuizMaster</h2>
        </button>

        <nav className="navigation">

          <button onClick={onHome}>
            <Home size={17} />
            Home
          </button>

          <button onClick={onLeaderboard}>
            <Trophy size={17} />
            Leaderboard
          </button>

        </nav>

      </div>
    </header>
  );
}

export default Header;
