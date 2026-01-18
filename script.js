const board = document.querySelector(".alphabet-board");
const detailLetter = document.getElementById("detail-letter");
const detailWord = document.getElementById("detail-word");
const moodButtons = document.querySelectorAll("[data-mood]");

const alphabetData = [
  { letter: "A", word: "Apple" },
  { letter: "B", word: "Balance" },
  { letter: "C", word: "Curiosity" },
  { letter: "D", word: "Design" },
  { letter: "E", word: "Empathy" },
  { letter: "F", word: "Focus" },
  { letter: "G", word: "Growth" },
  { letter: "H", word: "Harmony" },
  { letter: "I", word: "Insight" },
  { letter: "J", word: "Journey" },
  { letter: "K", word: "Knowledge" },
  { letter: "L", word: "Learning" },
  { letter: "M", word: "Momentum" },
  { letter: "N", word: "Nuance" },
  { letter: "O", word: "Opportunity" },
  { letter: "P", word: "Perspective" },
  { letter: "Q", word: "Question" },
  { letter: "R", word: "Reflection" },
  { letter: "S", word: "Systems" },
  { letter: "T", word: "Thinking" },
  { letter: "U", word: "Understanding" },
  { letter: "V", word: "Vision" },
  { letter: "W", word: "Wisdom" },
  { letter: "X", word: "Exploration" },
  { letter: "Y", word: "You" },
  { letter: "Z", word: "Zen" }
];

alphabetData.forEach(item => {
  const btn = document.createElement("button");
  btn.className = "letter";
  btn.setAttribute("role", "gridcell");
  btn.setAttribute(
    "aria-label",
    `Letter ${item.letter}, ${item.word}`
  );
  btn.textContent = item.letter;

  btn.addEventListener("mouseenter", () => showDetail(item));
  btn.addEventListener("focus", () => showDetail(item));
  btn.addEventListener("click", () => showDetail(item));

  board.appendChild(btn);
});

function showDetail(item) {
  detailLetter.textContent = item.letter;
  detailWord.textContent = item.word;
}

moodButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.body.dataset.mood = btn.dataset.mood;
  });
});