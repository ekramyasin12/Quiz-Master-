
import { CheckCircle, XCircle } from "lucide-react";

function Question({
  question,
  selectedAnswer,
  setSelectedAnswer,
  submitted
}) {
  return (
    <div className="question-card">

      <h2>{question.question}</h2>

      <div className="options-list">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          const isCorrect = option === question.correctAnswer;

          let optionClass = "option-button";

          if (submitted && isCorrect) {
            optionClass += " correct";
          } else if (submitted && isSelected && !isCorrect) {
            optionClass += " incorrect";
          } else if (isSelected) {
            optionClass += " selected";
          }

          return (
            <button
              key={option}
              className={optionClass}
              onClick={() => setSelectedAnswer(option)}
              disabled={submitted}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>

              <span>{option}</span>

              {submitted && isCorrect && (
                <CheckCircle size={20} />
              )}

              {submitted && isSelected && !isCorrect && (
                <XCircle size={20} />
              )}
            </button>
          );
        })}
      </div>

      {submitted && (
        <div className="explanation">
          <h3>
            {selectedAnswer === question.correctAnswer
              ? "Correct answer!"
              : "Not quite!"}
          </h3>

          <p>{question.explanation}</p>
        </div>
      )}

    </div>
  );
}

export default Question;
