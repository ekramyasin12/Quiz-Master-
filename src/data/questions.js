
export const questions = [
  // =====================================
  // HTML — EASY
  // =====================================
  {
    id: 1,
    category: "HTML",
    difficulty: "Easy",
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
    correctAnswer: "Hyper Text Markup Language",
    explanation: "HTML stands for Hyper Text Markup Language. It defines the structure of web pages."
  },
  {
    id: 2,
    category: "HTML",
    difficulty: "Easy",
    question: "Which HTML tag creates a paragraph?",
    options: ["<h1>", "<p>", "<div>", "<span>"],
    correctAnswer: "<p>",
    explanation: "The <p> element represents a paragraph."
  },
  {
    id: 3,
    category: "HTML",
    difficulty: "Easy",
    question: "Which tag is used to insert an image?",
    options: ["<picture>", "<image>", "<img>", "<src>"],
    correctAnswer: "<img>",
    explanation: "The <img> tag embeds an image in an HTML document."
  },
  {
    id: 4,
    category: "HTML",
    difficulty: "Easy",
    question: "Which tag creates the largest standard heading?",
    options: ["<h6>", "<heading>", "<h1>", "<head>"],
    correctAnswer: "<h1>",
    explanation: "HTML headings range from h1, the highest level, to h6."
  },
  {
    id: 5,
    category: "HTML",
    difficulty: "Easy",
    question: "Which tag creates a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    correctAnswer: "<a>",
    explanation: "The anchor tag <a> creates hyperlinks using the href attribute."
  },

  // =====================================
  // HTML — MEDIUM
  // =====================================
  {
    id: 6,
    category: "HTML",
    difficulty: "Medium",
    question: "Which attribute specifies the destination of a hyperlink?",
    options: ["src", "alt", "href", "target"],
    correctAnswer: "href",
    explanation: "The href attribute specifies the URL or destination of a link."
  },
  {
    id: 7,
    category: "HTML",
    difficulty: "Medium",
    question: "Which HTML element is used for an unordered list?",
    options: ["<ol>", "<ul>", "<li>", "<list>"],
    correctAnswer: "<ul>",
    explanation: "The <ul> element creates an unordered list, usually displayed with bullets."
  },
  {
    id: 8,
    category: "HTML",
    difficulty: "Medium",
    question: "Which input type hides the characters entered by a user?",
    options: ["text", "hidden", "password", "secure"],
    correctAnswer: "password",
    explanation: "An input with type password masks the characters entered by the user."
  },
  {
    id: 9,
    category: "HTML",
    difficulty: "Medium",
    question: "Which element contains metadata about an HTML document?",
    options: ["<body>", "<footer>", "<head>", "<main>"],
    correctAnswer: "<head>",
    explanation: "The head element contains metadata, document title, and links to resources."
  },
  {
    id: 10,
    category: "HTML",
    difficulty: "Medium",
    question: "Which attribute provides alternative text for an image?",
    options: ["title", "alt", "description", "text"],
    correctAnswer: "alt",
    explanation: "The alt attribute provides alternative text for images, especially useful for accessibility."
  },

  // =====================================
  // HTML — HARD
  // =====================================
  {
    id: 11,
    category: "HTML",
    difficulty: "Hard",
    question: "Which element is intended for the main content unique to a page?",
    options: ["<section>", "<main>", "<article>", "<aside>"],
    correctAnswer: "<main>",
    explanation: "The main element identifies the dominant content of the document."
  },
  {
    id: 12,
    category: "HTML",
    difficulty: "Hard",
    question: "What is the purpose of the HTML data-* attributes?",
    options: ["To add custom data to elements", "To connect databases", "To style elements", "To import JavaScript"],
    correctAnswer: "To add custom data to elements",
    explanation: "Custom data attributes store extra information on HTML elements."
  },
  {
    id: 13,
    category: "HTML",
    difficulty: "Hard",
    question: "Which attribute makes a form field mandatory?",
    options: ["validate", "required", "mandatory", "needed"],
    correctAnswer: "required",
    explanation: "The required attribute prevents form submission when the field has no valid value."
  },
  {
    id: 14,
    category: "HTML",
    difficulty: "Hard",
    question: "Which element is used to associate a caption with a figure?",
    options: ["<caption>", "<figcaption>", "<label>", "<summary>"],
    correctAnswer: "<figcaption>",
    explanation: "The figcaption element provides a caption for its parent figure."
  },
  {
    id: 15,
    category: "HTML",
    difficulty: "Hard",
    question: "Which attribute connects a label to a form control by its ID?",
    options: ["name", "for", "value", "control"],
    correctAnswer: "for",
    explanation: "The label's for attribute should match the form control's id."
  },

  // =====================================
  // CSS — EASY
  // =====================================
  {
    id: 16,
    category: "CSS",
    difficulty: "Easy",
    question: "What does CSS stand for?",
    options: ["Creative Style System", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Style Sheets"],
    correctAnswer: "Cascading Style Sheets",
    explanation: "CSS stands for Cascading Style Sheets and controls the presentation of web pages."
  },
  {
    id: 17,
    category: "CSS",
    difficulty: "Easy",
    question: "Which property changes the text color?",
    options: ["background", "font-style", "color", "text-size"],
    correctAnswer: "color",
    explanation: "The color property sets the foreground color of text."
  },
  {
    id: 18,
    category: "CSS",
    difficulty: "Easy",
    question: "Which property changes the background color?",
    options: ["background-color", "font-color", "color", "background-style"],
    correctAnswer: "background-color",
    explanation: "The background-color property sets an element's background color."
  },
  {
    id: 19,
    category: "CSS",
    difficulty: "Easy",
    question: "Which symbol selects a class in CSS?",
    options: ["#", ".", "*", "&"],
    correctAnswer: ".",
    explanation: "A dot selects a class, such as .container."
  },
  {
    id: 20,
    category: "CSS",
    difficulty: "Easy",
    question: "Which property controls the size of text?",
    options: ["font-size", "text-style", "font-weight", "text-transform"],
    correctAnswer: "font-size",
    explanation: "The font-size property sets the size of text."
  },

  // =====================================
  // CSS — MEDIUM
  // =====================================
  {
    id: 21,
    category: "CSS",
    difficulty: "Medium",
    question: "Which CSS layout system is designed for one-dimensional layouts?",
    options: ["Grid", "Flexbox", "Float", "Position"],
    correctAnswer: "Flexbox",
    explanation: "Flexbox is designed primarily for arranging items in one dimension: a row or a column."
  },
  {
    id: 22,
    category: "CSS",
    difficulty: "Medium",
    question: "Which property controls the space outside an element's border?",
    options: ["padding", "margin", "border-spacing", "gap"],
    correctAnswer: "margin",
    explanation: "Margin creates space outside an element's border."
  },
  {
    id: 23,
    category: "CSS",
    difficulty: "Medium",
    question: "Which property controls the space between an element's content and border?",
    options: ["margin", "padding", "outline", "gap"],
    correctAnswer: "padding",
    explanation: "Padding creates space between the content and the border."
  },
  {
    id: 24,
    category: "CSS",
    difficulty: "Medium",
    question: "Which CSS property rounds the corners of an element?",
    options: ["corner-radius", "border-style", "border-radius", "round"],
    correctAnswer: "border-radius",
    explanation: "The border-radius property rounds the corners of an element."
  },
  {
    id: 25,
    category: "CSS",
    difficulty: "Medium",
    question: "Which selector targets an element with the ID named header?",
    options: [".header", "#header", "*header", "header."],
    correctAnswer: "#header",
    explanation: "The hash symbol selects an element by its ID."
  },

  // =====================================
  // CSS — HARD
  // =====================================
  {
    id: 26,
    category: "CSS",
    difficulty: "Hard",
    question: "Which CSS property determines the stacking order of positioned elements?",
    options: ["display", "z-index", "overflow", "float"],
    correctAnswer: "z-index",
    explanation: "The z-index property controls the stacking order within applicable stacking contexts."
  },
  {
    id: 27,
    category: "CSS",
    difficulty: "Hard",
    question: "Which unit is relative to the font size of the root element?",
    options: ["em", "rem", "px", "vh"],
    correctAnswer: "rem",
    explanation: "The rem unit is relative to the root element's font size."
  },
  {
    id: 28,
    category: "CSS",
    difficulty: "Hard",
    question: "Which at-rule is commonly used to apply responsive styles?",
    options: ["@import", "@font-face", "@media", "@keyframes"],
    correctAnswer: "@media",
    explanation: "Media queries apply CSS rules based on conditions such as viewport width."
  },
  {
    id: 29,
    category: "CSS",
    difficulty: "Hard",
    question: "Which property controls what happens when content overflows an element?",
    options: ["visibility", "overflow", "position", "white-space"],
    correctAnswer: "overflow",
    explanation: "The overflow property controls how content outside an element's box is handled."
  },
  {
    id: 30,
    category: "CSS",
    difficulty: "Hard",
    question: "What does the CSS value box-sizing: border-box do?",
    options: ["Excludes padding from width", "Includes padding and border in the specified width", "Removes the border", "Makes the element inline"],
    correctAnswer: "Includes padding and border in the specified width",
    explanation: "With border-box, the declared width and height include content, padding, and border."
  },

  // =====================================
  // JAVASCRIPT — EASY
  // =====================================
  {
    id: 31,
    category: "JavaScript",
    difficulty: "Easy",
    question: "Which keyword declares a variable that can be reassigned?",
    options: ["const", "let", "static", "fixed"],
    correctAnswer: "let",
    explanation: "The let keyword declares a block-scoped variable that can be reassigned."
  },
  {
    id: 32,
    category: "JavaScript",
    difficulty: "Easy",
    question: "Which method displays a message in the browser console?",
    options: ["console.log()", "print()", "show()", "display()"],
    correctAnswer: "console.log()",
    explanation: "console.log() writes information to the browser's developer console."
  },
  {
    id: 33,
    category: "JavaScript",
    difficulty: "Easy",
    question: "Which data type represents true or false?",
    options: ["String", "Number", "Boolean", "Object"],
    correctAnswer: "Boolean",
    explanation: "Boolean values can be either true or false."
  },
  {
    id: 34,
    category: "JavaScript",
    difficulty: "Easy",
    question: "Which operator checks strict equality?",
    options: ["=", "==", "===", "!="],
    correctAnswer: "===",
    explanation: "The strict equality operator compares values without performing type conversion."
  },
  {
    id: 35,
    category: "JavaScript",
    difficulty: "Easy",
    question: "Which method adds an item to the end of an array?",
    options: ["pop()", "push()", "shift()", "slice()"],
    correctAnswer: "push()",
    explanation: "The push() method adds one or more elements to the end of an array."
  },

  // =====================================
  // JAVASCRIPT — MEDIUM
  // =====================================
  {
    id: 36,
    category: "JavaScript",
    difficulty: "Medium",
    question: "What does Array.map() return?",
    options: ["A new transformed array", "The original array only", "A number", "A Boolean"],
    correctAnswer: "A new transformed array",
    explanation: "map() creates a new array containing the results of calling a function on each element."
  },
  {
    id: 37,
    category: "JavaScript",
    difficulty: "Medium",
    question: "Which method selects the first element matching a CSS selector?",
    options: ["getElements()", "querySelector()", "selectAll()", "findElement()"],
    correctAnswer: "querySelector()",
    explanation: "document.querySelector() returns the first element matching the specified CSS selector."
  },
  {
    id: 38,
    category: "JavaScript",
    difficulty: "Medium",
    question: "What does JSON.parse() do?",
    options: ["Converts an object to JSON text", "Converts JSON text into a JavaScript value", "Deletes JSON data", "Creates an HTML element"],
    correctAnswer: "Converts JSON text into a JavaScript value",
    explanation: "JSON.parse() parses a JSON string and creates the corresponding JavaScript value."
  },
  {
    id: 39,
    category: "JavaScript",
    difficulty: "Medium",
    question: "Which array method creates a new array containing elements that pass a test?",
    options: ["map()", "filter()", "reduce()", "join()"],
    correctAnswer: "filter()",
    explanation: "filter() returns a new array containing elements that satisfy the provided condition."
  },
  {
    id: 40,
    category: "JavaScript",
    difficulty: "Medium",
    question: "What is the purpose of addEventListener()?",
    options: ["To create variables", "To listen for events on an element", "To remove HTML", "To style an element"],
    correctAnswer: "To listen for events on an element",
    explanation: "addEventListener() registers a function to run when a specified event occurs."
  },

  // =====================================
  // JAVASCRIPT — HARD
  // =====================================
  {
    id: 41,
    category: "JavaScript",
    difficulty: "Hard",
    question: "What is a closure in JavaScript?",
    options: ["A function with access to its outer lexical scope", "A loop that never ends", "A method that closes a browser", "A type of array"],
    correctAnswer: "A function with access to its outer lexical scope",
    explanation: "A closure allows a function to retain access to variables from its surrounding lexical scope."
  },
  {
    id: 42,
    category: "JavaScript",
    difficulty: "Hard",
    question: "What does Promise.all() do?",
    options: ["Runs only the first promise", "Waits for all promises to fulfill or rejects when one rejects", "Converts promises into callbacks", "Cancels all promises"],
    correctAnswer: "Waits for all promises to fulfill or rejects when one rejects",
    explanation: "Promise.all() fulfills with an array of results when all inputs fulfill, and rejects if an input rejects."
  },
  {
    id: 43,
    category: "JavaScript",
    difficulty: "Hard",
    question: "What is the purpose of the JavaScript event loop?",
    options: ["To style web pages", "To coordinate execution of queued callbacks and asynchronous tasks", "To create HTML tags", "To store browser passwords"],
    correctAnswer: "To coordinate execution of queued callbacks and asynchronous tasks",
    explanation: "The event loop coordinates the call stack and task queues so asynchronous callbacks can execute."
  },
  {
    id: 44,
    category: "JavaScript",
    difficulty: "Hard",
    question: "What does the spread syntax do with an array?",
    options: ["Deletes the array", "Expands its elements", "Sorts the array", "Converts it to a string"],
    correctAnswer: "Expands its elements",
    explanation: "The spread syntax expands iterable elements, often when copying or combining arrays."
  },
  {
    id: 45,
    category: "JavaScript",
    difficulty: "Hard",
    question: "What does the await keyword do inside an async function?",
    options: ["Stops the entire browser", "Pauses that function until a promise settles", "Deletes a promise", "Creates a new thread"],
    correctAnswer: "Pauses that function until a promise settles",
    explanation: "await suspends the async function until the promise settles, then returns its fulfillment value or throws its rejection."
  },

  // =====================================
  // REACT — EASY
  // =====================================
  {
    id: 46,
    category: "React",
    difficulty: "Easy",
    question: "What is React primarily used for?",
    options: ["Building user interfaces", "Managing databases", "Creating operating systems", "Editing images"],
    correctAnswer: "Building user interfaces",
    explanation: "React is a JavaScript library for building user interfaces."
  },
  {
    id: 47,
    category: "React",
    difficulty: "Easy",
    question: "What is a React component?",
    options: ["A reusable piece of UI", "A database table", "A CSS property", "A browser extension"],
    correctAnswer: "A reusable piece of UI",
    explanation: "Components are reusable building blocks used to create React interfaces."
  },
  {
    id: 48,
    category: "React",
    difficulty: "Easy",
    question: "Which syntax is commonly used to describe UI in React?",
    options: ["SQL", "JSX", "XML only", "Markdown"],
    correctAnswer: "JSX",
    explanation: "JSX is a syntax extension that lets developers describe UI using markup-like syntax in JavaScript."
  },
  {
    id: 49,
    category: "React",
    difficulty: "Easy",
    question: "Which hook is used to add state to a function component?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    correctAnswer: "useState",
    explanation: "useState adds state to a function component and provides a setter to update it."
  },
  {
    id: 50,
    category: "React",
    difficulty: "Easy",
    question: "How are values commonly passed from a parent component to a child?",
    options: ["Props", "CSS", "Routes", "Events only"],
    correctAnswer: "Props",
    explanation: "Props allow parent components to pass data to child components."
  },

  // =====================================
  // REACT — MEDIUM
  // =====================================
  {
    id: 51,
    category: "React",
    difficulty: "Medium",
    question: "What is the purpose of the useEffect hook?",
    options: ["To style components", "To synchronize with external systems", "To create CSS classes", "To replace JSX"],
    correctAnswer: "To synchronize with external systems",
    explanation: "useEffect is used to synchronize a component with external systems, such as subscriptions or browser APIs."
  },
  {
    id: 52,
    category: "React",
    difficulty: "Medium",
    question: "Why should list items have a key prop?",
    options: ["To add colors", "To help React identify items between renders", "To make text bold", "To create routes"],
    correctAnswer: "To help React identify items between renders",
    explanation: "Keys help React track list items when items are added, removed, or reordered."
  },
  {
    id: 53,
    category: "React",
    difficulty: "Medium",
    question: "What is a controlled input in React?",
    options: ["An input whose value is controlled by React state", "An input that cannot be edited", "An input styled with CSS", "An input without a form"],
    correctAnswer: "An input whose value is controlled by React state",
    explanation: "A controlled input receives its value from React state and updates through an event handler."
  },
  {
    id: 54,
    category: "React",
    difficulty: "Medium",
    question: "Which prop is used to handle a click event in React?",
    options: ["onclick", "onClick", "clickEvent", "onPressEvent"],
    correctAnswer: "onClick",
    explanation: "React uses the camelCase onClick prop to handle click events."
  },
  {
    id: 55,
    category: "React",
    difficulty: "Medium",
    question: "What does lifting state up mean in React?",
    options: ["Moving shared state to a common parent", "Deleting component state", "Moving CSS into JavaScript", "Making a component larger"],
    correctAnswer: "Moving shared state to a common parent",
    explanation: "Lifting state up means moving shared state to the closest common parent of the components that need it."
  },

  // =====================================
  // REACT — HARD
  // =====================================
  {
    id: 56,
    category: "React",
    difficulty: "Hard",
    question: "What is the purpose of useMemo?",
    options: ["To memoize a calculated value", "To navigate between pages", "To fetch data automatically", "To create a new component"],
    correctAnswer: "To memoize a calculated value",
    explanation: "useMemo caches a calculation result between renders while its dependencies remain unchanged."
  },
  {
    id: 57,
    category: "React",
    difficulty: "Hard",
    question: "What is the purpose of useCallback?",
    options: ["To cache a function definition", "To update CSS", "To create a database", "To remove props"],
    correctAnswer: "To cache a function definition",
    explanation: "useCallback caches a function definition between renders while its dependencies remain unchanged."
  },
  {
    id: 58,
    category: "React",
    difficulty: "Hard",
    question: "What is a React fragment used for?",
    options: ["Grouping elements without adding an extra DOM element", "Creating a new browser window", "Storing component state", "Adding a CSS animation"],
    correctAnswer: "Grouping elements without adding an extra DOM element",
    explanation: "Fragments group multiple children without adding an unnecessary wrapper element to the DOM."
  },
  {
    id: 59,
    category: "React",
    difficulty: "Hard",
    question: "What is the purpose of React.memo?",
    options: ["To memoize a component and skip some unnecessary renders", "To store data permanently", "To replace useState", "To create an API"],
    correctAnswer: "To memoize a component and skip some unnecessary renders",
    explanation: "React.memo can skip re-rendering a component when its props have not changed."
  },
  {
    id: 60,
    category: "React",
    difficulty: "Hard",
    question: "What is the purpose of the useRef hook?",
    options: ["To store a mutable value or reference a DOM element", "To create a route", "To replace all props", "To automatically fetch API data"],
    correctAnswer: "To store a mutable value or reference a DOM element",
    explanation: "useRef returns an object whose current property persists between renders without triggering a render when changed."
  },

  // =====================================
  // GENERAL KNOWLEDGE — EASY
  // =====================================
  {
    id: 61,
    category: "General Knowledge",
    difficulty: "Easy",
    question: "What is the capital city of Ethiopia?",
    options: ["Bahir Dar", "Addis Ababa", "Hawassa", "Mekelle"],
    correctAnswer: "Addis Ababa",
    explanation: "Addis Ababa is the capital city of Ethiopia."
  },
  {
    id: 62,
    category: "General Knowledge",
    difficulty: "Easy",
    question: "How many days are there in a normal year?",
    options: ["360", "365", "366", "364"],
    correctAnswer: "365",
    explanation: "A normal calendar year has 365 days."
  },
  {
    id: 63,
    category: "General Knowledge",
    difficulty: "Easy",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Mercury"],
    correctAnswer: "Mars",
    explanation: "Mars is called the Red Planet because of the iron oxide on its surface."
  },
  {
    id: 64,
    category: "General Knowledge",
    difficulty: "Easy",
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    correctAnswer: "Pacific Ocean",
    explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
  },
  {
    id: 65,
    category: "General Knowledge",
    difficulty: "Easy",
    question: "How many continents are commonly recognized?",
    options: ["Five", "Six", "Seven", "Eight"],
    correctAnswer: "Seven",
    explanation: "The commonly taught model recognizes seven continents."
  },

  // =====================================
  // GENERAL KNOWLEDGE — MEDIUM
  // =====================================
  {
    id: 66,
    category: "General Knowledge",
    difficulty: "Medium",
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
    correctAnswer: "Carbon dioxide",
    explanation: "Plants absorb carbon dioxide and use it, together with water and light energy, during photosynthesis."
  },
  {
    id: 67,
    category: "General Knowledge",
    difficulty: "Medium",
    question: "What is the chemical symbol for gold?",
    options: ["Ag", "Au", "Go", "Gd"],
    correctAnswer: "Au",
    explanation: "Gold's chemical symbol is Au, from the Latin word aurum."
  },
  {
    id: 68,
    category: "General Knowledge",
    difficulty: "Medium",
    question: "Which organ pumps blood around the human body?",
    options: ["Lungs", "Brain", "Heart", "Liver"],
    correctAnswer: "Heart",
    explanation: "The heart pumps blood through the circulatory system."
  },
  {
    id: 69,
    category: "General Knowledge",
    difficulty: "Medium",
    question: "Which is the largest planet in our solar system?",
    options: ["Earth", "Saturn", "Jupiter", "Neptune"],
    correctAnswer: "Jupiter",
    explanation: "Jupiter is the largest planet in our solar system."
  },
  {
    id: 70,
    category: "General Knowledge",
    difficulty: "Medium",
    question: "What is the process by which water changes from liquid to gas called?",
    options: ["Condensation", "Evaporation", "Freezing", "Melting"],
    correctAnswer: "Evaporation",
    explanation: "Evaporation is the process in which liquid water changes into water vapor."
  },

  // =====================================
  // GENERAL KNOWLEDGE — HARD
  // =====================================
  {
    id: 71,
    category: "General Knowledge",
    difficulty: "Hard",
    question: "Which scientist formulated the three laws of motion?",
    options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Nikola Tesla"],
    correctAnswer: "Isaac Newton",
    explanation: "Isaac Newton described the three laws of motion in his work Principia Mathematica."
  },
  {
    id: 72,
    category: "General Knowledge",
    difficulty: "Hard",
    question: "What is the SI unit of electric resistance?",
    options: ["Volt", "Ampere", "Ohm", "Watt"],
    correctAnswer: "Ohm",
    explanation: "The ohm is the SI derived unit of electrical resistance."
  },
  {
    id: 73,
    category: "General Knowledge",
    difficulty: "Hard",
    question: "Which layer of Earth's atmosphere contains most of the ozone layer?",
    options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
    correctAnswer: "Stratosphere",
    explanation: "Most atmospheric ozone is concentrated in the stratosphere."
  },
  {
    id: 74,
    category: "General Knowledge",
    difficulty: "Hard",
    question: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    correctAnswer: "2",
    explanation: "Two is the smallest prime number and the only even prime number."
  },
  {
    id: 75,
    category: "General Knowledge",
    difficulty: "Hard",
    question: "Which part of a cell contains most of its genetic material in a typical human cell?",
    options: ["Cell membrane", "Nucleus", "Cytoplasm", "Ribosome"],
    correctAnswer: "Nucleus",
    explanation: "The nucleus contains most of the DNA in a typical human cell."
  }
];
