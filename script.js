let currentStep = 0;
let selectedExpression = "";
let selectedReaction = "";
let selectedLeadership = "";

const questions = [
  { text: "表情が豊かで声も大きく出せる？", type: "expression", yes: "エナジー", no: "next" },
  { text: "表情や声は控えめだけど安定感がある？", type: "expression", yes: "バランス", no: "静的" },
  { text: "緊張しても即時介入できる？", type: "reaction", yes: "即応", no: "next" },
  { text: "慎重に考えてから行動する？", type: "reaction", yes: "慎重", no: "共感" },
  { text: "チームを自分から引っ張る？", type: "leadership", yes: "リーダー", no: "next" },
  { text: "参加者・チームのサポートを重視する？", type: "leadership", yes: "支援", no: "調整" }
];

const questionText = document.getElementById("question-text");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const resultContainer = document.getElementById("result-container");
const questionContainer = document.getElementById("question-container");

const resultName = document.getElementById("result-name");
const resultFeatures = document.getElementById("result-features");
const resultChallenges = document.getElementById("result-challenges");
const resultAdvice = document.getElementById("result-advice");

const restartBtn = document.getElementById("restart-btn");

let typesData = {}; // fetch from types.json

fetch('types.json')
  .then(response => response.json())
  .then(data => typesData = data)
  .then(() => loadQuestion());

function loadQuestion() {
  if(currentStep < questions.length) {
    questionText.innerText = questions[currentStep].text;
  } else {
    showResult();
  }
}

yesBtn.addEventListener("click", () => handleAnswer("yes"));
noBtn.addEventListener("click", () => handleAnswer("no"));

function handleAnswer(answer) {
  const q = questions[currentStep];
  if(q.type === "expression") {
    if(answer === "yes") selectedExpression = q.yes;
    else if(q.no !== "next") selectedExpression = q.no;
  } else if(q.type === "reaction") {
    if(answer === "yes") selectedReaction = q.yes;
    else if(q.no !== "next") selectedReaction = q.no;
  } else if(q.type === "leadership") {
    if(answer === "yes") selectedLeadership = q.yes;
    else if(q.no !== "next") selectedLeadership = q.no;
  }
  currentStep++;
  loadQuestion();
}

function showResult() {
  questionContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  const typeName = `${selectedExpression}${selectedReaction}${selectedLeadership}型`;
  const typeData = typesData[typeName];

  if(typeData) {
    resultName.innerText = typeName;
    resultFeatures.innerText = typeData.features;
    resultChallenges.innerText = typeData.challenges;
    resultAdvice.innerText = typeData.advice;
  } else {
    resultName.innerText = "タイプが見つかりませんでした";
  }
}

restartBtn.addEventListener("click", () => {
  currentStep = 0;
  selectedExpression = "";
  selectedReaction = "";
  selectedLeadership = "";
  questionContainer.classList.remove("hidden");
  resultContainer.classList.add("hidden");
  loadQuestion();
});
