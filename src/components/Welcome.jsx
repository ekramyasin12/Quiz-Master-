
import { Brain, Trophy, Clock, Target, ArrowRight } from "lucide-react";

function Welcome({ onStart }) {
  return (
    <section className="welcome" id="home">
      <div className="welcome-content">
        <span className="welcome-badge">
          <Brain size={16} />
          Test Your Knowledge
        </span>

        <h1>
          Challenge Your Mind.
          <span> Become a Master.</span>
        </h1>

        <p>
          Explore different topics, answer exciting questions,
          and discover how much you really know.
        </p>

        <button className="start-button" onClick={onStart}>
          Start Quiz
          <ArrowRight size={20} />
        </button>

        <div className="welcome-stats">
          <div className="stat">
            <Brain size={22} />
            <div>
              <h3>5</h3>
              <span>Categories</span>
            </div>
          </div>

          <div className="stat">
            <Trophy size={22} />
            <div>
              <h3>75</h3>
              <span>Questions</span>
            </div>
          </div>

          <div className="stat">
            <Clock size={22} />
            <div>
              <h3>Timed</h3>
              <span>Challenges</span>
            </div>
          </div>
        </div>
      </div>

      <div className="welcome-visual">
        <div className="welcome-circle">
          <Brain size={110} strokeWidth={1.3} />
        </div>

        <div className="floating-card">
          <Target size={22} />
          <div>
            <strong>Improve Daily</strong>
            <span>Learn something new</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Welcome;
