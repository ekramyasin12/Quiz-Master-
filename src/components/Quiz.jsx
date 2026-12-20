
import { useCallback, useMemo, useState } from "react";
import { ArrowRight, Send } from "lucide-react";

import ProgressBar from "./ProgressBar";
import Timer from "./Timer";
import Question from "./Question";

function Quiz({
  questions,
  category,
  difficulty,
  onFinish
}) {
  // Filter questions based on selected category and difficulty
  const quizQuestions = useMemo(() => {
    return questions.filter(
      (question) =>
        question.category === category &&
        question.difficulty === difficulty
    );
  }, [questions, category, difficulty]);

  // Quiz states
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState([]);

  // Current question
  const currentQuestion = quizQuestions[currentIndex];

  // Save answer only once
  const saveAnswer = useCallback(
    (answer) => {
      if (submitted || !currentQuestion) return;

      setSubmitted(true);

      setAnswers((previousAnswers) => [
        ...previousAnswers,
        {
          question: currentQuestion,
          selectedAnswer: answer,
          isCorrect: answer === currentQuestion.correctAnswer
        }
      ]);
    },
    [submitted, currentQuestion]
  );

  // Move to next question or finish quiz
  const handleNext = () => {
    if (currentIndex + 1 < quizQuestions.length) {
      setCurrentIndex((previousIndex) => previousIndex + 1);

      setSelectedAnswer("");
      setSubmitted(false);
    } else {
      onFinish(answers);
    }
  };

  // Handle empty question list
  if (quizQuestions.length === 0) {
    return (
      <div className="quiz-empty">
        <h2>No questions available</h2>

        <p>
          No questions were found for {category} at {difficulty} difficulty.
        </p>
      </div>
    );
  }

  return (
    <section className="quiz-section">

      {/* QUIZ HEADER */}
      <div className="quiz-top">
        <div>
          <span className="quiz-label">
            {category}
          </span>

          <h1>{difficulty} Challenge</h1>
        </div>

        <span className="question-number">
          Question {currentIndex + 1} of {quizQuestions.length}
        </span>
      </div>

      {/* PROGRESS BAR */}
      <ProgressBar
        current={currentIndex + 1}
        total={quizQuestions.length}
      />

      {/* COUNTDOWN TIMER */}
      <Timer
        key={currentQuestion.id}
        duration={20}
        isActive={!submitted}
        onTimeUp={() => saveAnswer("")}
      />

      {/* QUESTION AND OPTIONS */}
      <Question
        question={currentQuestion}
        selectedAnswer={selectedAnswer}
        setSelectedAnswer={setSelectedAnswer}
        submitted={submitted}
      />

      {/* ACTION BUTTON */}
      {!submitted ? (

        <button
          className="submit-button"
          disabled={!selectedAnswer}
          onClick={() => saveAnswer(selectedAnswer)}
        >
          <Send size={18} />
          Submit Answer
        </button>

      ) : (

        <button
          className="submit-button"
          onClick={handleNext}
        >
          {currentIndex + 1 === quizQuestions.length
            ? "View Results"
            : "Next Question"}

          <ArrowRight size={18} />
        </button>

      )}

    </section>
  );
}

export default Quiz;
