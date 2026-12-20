
import { useState } from "react";

import Header from "./components/Header";
import Welcome from "./components/Welcome";
import CategorySelector from "./components/CategorySelector";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import Leaderboard from "./components/Leaderboard";

import { questions } from "./data/questions";

import "./App.css";

// Safely load saved scores
function loadScores() {
  try {
    const savedScores = localStorage.getItem("quizmaster_scores");

    return savedScores ? JSON.parse(savedScores) : [];
  } catch (error) {
    console.error("Could not load saved scores:", error);
    return [];
  }
}

function App() {
  const [screen, setScreen] = useState("welcome");

  const [selectedCategory, setSelectedCategory] = useState("HTML");

  const [selectedDifficulty, setSelectedDifficulty] = useState("Easy");

  const [quizResults, setQuizResults] = useState([]);

  const [scores, setScores] = useState(loadScores);

  // Save quiz results
  function finishQuiz(results) {
    setQuizResults(results);

    const correctAnswers = results.filter(
      (answer) => answer.isCorrect
    ).length;

    const totalQuestions = results.length;

    const percentage = totalQuestions > 0
      ? Math.round((correctAnswers / totalQuestions) * 100)
      : 0;

    const newScore = {
      id: `${Date.now()}-${Math.random()}`,
      category: selectedCategory,
      difficulty: selectedDifficulty,
      correctAnswers,
      totalQuestions,
      percentage,
      date: new Date().toISOString()
    };

    const updatedScores = [
      ...scores,
      newScore
    ].slice(-20);

    setScores(updatedScores);

    try {
      localStorage.setItem(
        "quizmaster_scores",
        JSON.stringify(updatedScores)
      );
    } catch (error) {
      console.error("Could not save score:", error);
    }

    setScreen("results");
  }

  // Restart quiz
  function retryQuiz() {
    setQuizResults([]);
    setScreen("quiz");
  }

  // Return home
  function goHome() {
    setQuizResults([]);
    setScreen("welcome");
  }

  // Open leaderboard
  function openLeaderboard() {
    setScreen("leaderboard");
  }

  // Clear saved scores
  function clearScores() {
    const updatedScores = [];

    setScores(updatedScores);

    try {
      localStorage.removeItem("quizmaster_scores");
    } catch (error) {
      console.error("Could not clear saved scores:", error);
    }
  }

  return (
    <div className="app">

      <Header
        onHome={goHome}
        onLeaderboard={openLeaderboard}
      />

      <main>

        {screen === "welcome" && (
          <Welcome
            onStart={() => setScreen("setup")}
          />
        )}

        {screen === "setup" && (
          <CategorySelector
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedDifficulty={selectedDifficulty}
            setSelectedDifficulty={setSelectedDifficulty}
            onStart={() => setScreen("quiz")}
          />
        )}

        {screen === "quiz" && (
          <Quiz
            questions={questions}
            category={selectedCategory}
            difficulty={selectedDifficulty}
            onFinish={finishQuiz}
          />
        )}

        {screen === "results" && (
          <Result
            answers={quizResults}
            category={selectedCategory}
            difficulty={selectedDifficulty}
            onRetry={retryQuiz}
            onHome={goHome}
          />
        )}

        {screen === "leaderboard" && (
          <Leaderboard
            scores={scores}
            onClear={clearScores}
          />
        )}

      </main>

    </div>
  );
}

export default App;
