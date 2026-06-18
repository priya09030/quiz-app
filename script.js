let questions = [
    { q: "2 + 2 = ?", options: ["3", "4", "5"], answer: "4" },
    { q: "Capital of India?", options: ["Chennai", "Delhi", "Mumbai"], answer: "Delhi" },
    { q: "JS stands for?", options: ["JavaSource", "JavaScript", "JustScript"], answer: "JavaScript" }
];

let index = 0;
let score = 0;
let timer;
let timeLeft = 10;
let answered = false;

function loadQuestion() {
    answered = false;
    timeLeft = 10;
    document.getElementById("timer").innerText = "Time: " + timeLeft;

    startTimer();

    let q = questions[index];
    document.getElementById("question").innerText = q.q;

    let optionsHTML = "";
    q.options.forEach(opt => {
        optionsHTML += `<button onclick="checkAnswer(this, '${opt}')">${opt}</button>`;
    });

    document.getElementById("options").innerHTML = optionsHTML;
}

function startTimer() {
    clearInterval(timer);

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = "Time: " + timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            disableOptions();
        }
    }, 1000);
}

function checkAnswer(btn, selected) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    let correct = questions[index].answer;

    let buttons = document.querySelectorAll("#options button");

    buttons.forEach(b => {
        if (b.innerText === correct) {
            b.classList.add("correct");
        } else {
            b.classList.add("wrong");
        }
        b.disabled = true;
    });

    if (selected === correct) {
        score++;
    }
}

function disableOptions() {
    let buttons = document.querySelectorAll("#options button");
    buttons.forEach(b => b.disabled = true);
}

function nextQuestion() {
    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.querySelector(".container").innerHTML = `
        <h2>Your Score: ${score}/${questions.length}</h2>
        <button id="restartBtn" onclick="restartQuiz()">Restart</button>
    `;
}

function restartQuiz() {
    index = 0;
    score = 0;
    loadQuestion();
}

loadQuestion();