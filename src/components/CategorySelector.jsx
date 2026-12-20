
import {
  Code,
  Palette,
  Braces,
  Atom,
  Globe,
  ArrowRight
} from "lucide-react";

const categories = [
  { name: "HTML", icon: Code, description: "Web page structure" },
  { name: "CSS", icon: Palette, description: "Web page styling" },
  { name: "JavaScript", icon: Braces, description: "Programming skills" },
  { name: "React", icon: Atom, description: "Frontend development" },
  { name: "General Knowledge", icon: Globe, description: "Explore the world" }
];

function CategorySelector({
  selectedCategory,
  setSelectedCategory,
  selectedDifficulty,
  setSelectedDifficulty,
  onStart
}) {
  const difficulties = ["Easy", "Medium", "Hard"];

  return (
    <section className="category-section" id="categories">

      <div className="section-heading">
        <span>YOUR CHALLENGE</span>
        <h1>Choose Your Quiz</h1>
        <p>Select a category and difficulty to get started.</p>
      </div>

      <h3 className="selection-title">Select Category</h3>

      <div className="category-grid">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <button
              key={category.name}
              className={`category-card ${
                selectedCategory === category.name ? "selected" : ""
              }`}
              onClick={() => setSelectedCategory(category.name)}
            >
              <Icon size={30} />

              <h3>{category.name}</h3>
              <p>{category.description}</p>
            </button>
          );
        })}
      </div>

      <h3 className="selection-title">Select Difficulty</h3>

      <div className="difficulty-options">
        {difficulties.map((difficulty) => (
          <button
            key={difficulty}
            className={`difficulty-button ${
              selectedDifficulty === difficulty ? "selected" : ""
            }`}
            onClick={() => setSelectedDifficulty(difficulty)}
          >
            {difficulty}
          </button>
        ))}
      </div>

      <button className="start-button setup-start" onClick={onStart}>
        Start Challenge
        <ArrowRight size={20} />
      </button>

    </section>
  );
}

export default CategorySelector;
