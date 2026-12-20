
import {
  Trophy,
  CheckCircle,
  XCircle,
  RotateCcw,
  Home,
  Award
} from "lucide-react";

function Result({ answers, category, difficulty, onRetry, onHome }) {
  const totalQuestions = answers.length;

  const correctAnswers = answers.filter(
    (answer) => answer.isCorrect
  ).length;

  const incorrectAnswers = totalQuestions - correctAnswers;

  const percentage = totalQuestions > 0
    ? Math.round((correctAnswers / totalQuestions) * 100)
    : 0;

  let performance = "";
  let message = "";

  if (percentage === 100) {
    performance = "Perfect Score!";
    message = "Outstanding! You answered every question correctly.";
  } else if (percentage >= 70) {
    performance = "Excellent Work!";
    message = "Great job! You have a strong understanding of this topic.";
  } else if (percentage >= 50) {
    performance = "Good Effort!";
    message = "You're making progress. Keep practising to improve.";
  } else {
    performance = "Keep Learning!";
    message = "Every attempt is a learning opportunity. Try again!";
  }

  return (
    <section className="result-section">

      {/* RESULTS HEADING */}
      <div className="result-heading">
        <div className="result-trophy">
          <Trophy size={38} />
        </div>

        <span className="result-label">QUIZ COMPLETED</span>

        <h1>{performance}</h1>

        <p>{message}</p>

        <div className="result-category">
          {category} <span>•</span> {difficulty}
        </div>
      </div>

      {/* SCORE CARD */}
      <div className="result-score-card">

        <div
          className="score-circle"
          style={{
            "--score-percentage": `${percentage}%`
          }}
        >
          <div className="score-circle-inner">
            <strong>{percentage}%</strong>
            <span>Your Score</span>
          </div>
        </div>

        <h2>
          {correctAnswers} / {totalQuestions}
        </h2>

        <p>Correct answers</p>

      </div>

      {/* STATISTICS */}
      <div className="result-stats">

        <div className="result-stat correct-stat">
          <CheckCircle size={25} />

          <div>
            <h3>{correctAnswers}</h3>
            <span>Correct Answers</span>
          </div>
        </div>

        <div className="result-stat incorrect-stat">
          <XCircle size={25} />

          <div>
            <h3>{incorrectAnswers}</h3>
            <span>Incorrect Answers</span>
          </div>
        </div>

        <div className="result-stat total-stat">
          <Award size={25} />

          <div>
            <h3>{totalQuestions}</h3>
            <span>Total Questions</span>
          </div>
        </div>

      </div>

      {/* ANSWER REVIEW */}
      <div className="review-section">

        <div className="review-heading">
          <div>
            <span>LEARN FROM YOUR ANSWERS</span>
            <h2>Answer Review</h2>
          </div>
        </div>

        {answers.map((answer, index) => (
          <div
            className="review-card"
            key={answer.question.id}
          >

            <div className="review-question-heading">

              <span className="review-number">
                Question {index + 1}
              </span>

              {answer.isCorrect ? (
                <span className="review-status correct-status">
                  <CheckCircle size={16} />
                  Correct
                </span>
              ) : (
                <span className="review-status incorrect-status">
                  <XCircle size={16} />
                  Incorrect
                </span>
              )}

            </div>

            <h3>{answer.question.question}</h3>

            <div className="review-answer">
              <span>Your answer:</span>

              <strong>
                {answer.selectedAnswer || "Not answered"}
              </strong>
            </div>

            {!answer.isCorrect && (
              <div className="correct-answer">
                <span>Correct answer:</span>

                <strong>
                  {answer.question.correctAnswer}
                </strong>
              </div>
            )}

            <div className="review-explanation">
              <strong>Explanation:</strong>
              <p>{answer.question.explanation}</p>
            </div>

          </div>
        ))}

      </div>

      {/* ACTION BUTTONS */}
      <div className="result-actions">

        <button
          className="retry-button"
          onClick={onRetry}
        >
          <RotateCcw size={19} />
          Try Again
        </button>

        <button
          className="home-button"
          onClick={onHome}
        >
          <Home size={19} />
          Back to Home
        </button>

      </div>

    </section>
  );
}

export default Result;
