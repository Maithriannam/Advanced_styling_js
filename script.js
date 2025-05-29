const questions = [
  "What is the capital of France?",
  "Which language is used for styling web pages?",
  "What does API stand for?"
];
let current = 0;

function nextQuestion() {
  current = (current + 1) % questions.length;
  document.getElementById("question").textContent = questions[current];
}

document.getElementById("question").textContent = questions[current];

// Fetch joke from Joke API
fetch("https://official-joke-api.appspot.com/random_joke")
  .then(res => res.json())
  .then(data => {
    document.getElementById("joke").textContent = data.setup + " - " + data.punchline;
  })
  .catch(err => {
    document.getElementById("joke").textContent = "Failed to load joke.";
  });
