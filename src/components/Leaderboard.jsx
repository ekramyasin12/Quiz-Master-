
import { Trophy, Medal, Award, Trash2 } from "lucide-react";

function Leaderboard({ scores, onClear }) {
  const sortedScores = [...scores].sort(
    (a, b) => b.percentage - a.percentage
  );

  const getRankIcon = (index) => {
    if (index === 0) return <Trophy size={22} />;
    if (index === 1) return <Medal size={22} />;
    if (index === 2) return <Award size={22} />;

    return <span className="rank-number">{index + 1}</span>;
  };

  return (
    <section className="leaderboard-section" id="leaderboard">

      <div className="leaderboard-heading">
        <span>YOUR ACHIEVEMENTS</span>
        <h1>Leaderboard</h1>
        <p>Track your quiz performance and celebrate your progress.</p>
      </div>

      {sortedScores.length === 0 ? (
        <div className="leaderboard-empty">
          <Trophy size={55} />
          <h2>No scores yet</h2>
          <p>Complete your first quiz to appear on the leaderboard.</p>
        </div>
      ) : (
        <>
          <div className="leaderboard-summary">
            <div>
              <span>Total Attempts</span>
              <strong>{sortedScores.length}</strong>
            </div>

            <div>
              <span>Best Score</span>
              <strong>{sortedScores[0].percentage}%</strong>
            </div>
          </div>

          <div className="leaderboard-list">

            <div className="leaderboard-table-heading">
              <span>Rank</span>
              <span>Category</span>
              <span>Score</span>
              <span>Date</span>
            </div>

            {sortedScores.map((score, index) => (
              <div className="leaderboard-row" key={score.id}>

                <div className={`rank rank-${index + 1}`}>
                  {getRankIcon(index)}
                </div>

                <div className="leaderboard-category">
                  <strong>{score.category}</strong>
                  <span>{score.difficulty}</span>
                </div>

                <div className="leaderboard-score">
                  <strong>{score.percentage}%</strong>
                  <span>
                    {score.correctAnswers}/{score.totalQuestions} correct
                  </span>
                </div>

                <div className="leaderboard-date">
                  {new Date(score.date).toLocaleDateString()}
                </div>

              </div>
            ))}

          </div>

          <button className="clear-scores-button" onClick={onClear}>
            <Trash2 size={17} />
            Clear Leaderboard
          </button>
        </>
      )}

    </section>
  );
}

export default Leaderboard;
