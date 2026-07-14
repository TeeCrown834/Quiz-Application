const questions = [
    {
        question: "The students _____ studying for their examination.",
        answers: [
            { text: "is", correct: false },
            { text: "was", correct: false },
            { text: "are", correct: true },
            { text: "be", correct: false },

        ]
    },
    {
        question: "She _____ finished her assignment before dinner.",
        answers: [
            { text: "has", correct: true },
            { text: "have", correct: false },
            { text: "will", correct: false },
            { text: "having", correct: false },

        ]
    },
    {
        question: "They _____ going to the market.",
        answers: [
            { text: "is", correct: false },
            { text: "am", correct: false },
            { text: "are", correct: true },
            { text: "be", correct: false },

        ]
    },

    {
        question: " _____  you help me with this exercise?",
        answers: [
            { text: "May", correct: false },
            { text: "Can", correct: true },
            { text: "Must", correct: false },
            { text: "Ought", correct: false },

        ]
    },
    {
        question: "We ________ not attend the meeting yesterday.",
        answers: [
            { text: "Do", correct: false },
            { text: "Does", correct: false },
            { text: "Did", correct: true },
            { text: "Doing", correct: false },

        ]
    }
];

let userAnswers = new Array(questions.length).fill(null);

let currentQuestion = 0;
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");

const option0 = document.getElementById("option0");
const option1 = document.getElementById("option1");
const option2 = document.getElementById("option2");
const option3 = document.getElementById("option3");

const nextBtn = document.getElementById("nextBtn");
const previousBtn = document.getElementById("previousBtn");
const submitBtn = document.getElementById("submitBtn");


function showQuestion() {

    questionNumber.innerHTML = "Question " + (currentQuestion + 1) + " of " + questions.length;

    questionText.innerHTML = questions[currentQuestion].question;

    option0.innerHTML = "A. " + questions[currentQuestion].answers[0].text;
    option1.innerHTML = "B. " + questions[currentQuestion].answers[1].text;
    option2.innerHTML = "C. " + questions[currentQuestion].answers[2].text;
    option3.innerHTML = "D. " + questions[currentQuestion].answers[3].text;

    // Restore previously selected answer
    const radios = document.getElementsByName("answer");

    radios.forEach(radio => radio.checked = false);

    if (userAnswers[currentQuestion] !== null) {
        radios[userAnswers[currentQuestion]].checked = true;
    }

    if (currentQuestion == 0) {
        previousBtn.style.display = "none";
    } else {
        previousBtn.style.display = "inline-block";
    }

    if (currentQuestion == questions.length - 1) {
        nextBtn.style.display = "none";
        submitBtn.style.display = "inline-block";
    } else {
        nextBtn.style.display = "inline-block";
        submitBtn.style.display = "none";
    }
}

showQuestion()

function saveAnswer() {
    const radios = document.getElementsByName("answer");

    radios.forEach((radio, index) => {
        if (radio.checked) {
            userAnswers[currentQuestion] = index;
        }
    });
}
function nextQuestion() {
    saveAnswer();

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    }
}

function previousQuestion() {
    saveAnswer();

    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
}
function submitQuiz() {

    saveAnswer();

    let score = 0;

    for (let i = 0; i < questions.length; i++) {

        if (
            userAnswers[i] !== null &&
            questions[i].answers[userAnswers[i]].correct
        ) {
            score++;
        }
    }


    let isConfirmed = confirm(`You scored ${score} out of ${questions.length}. Do you want to restart?`);

    if (isConfirmed) {
        // Action to take when OK is clicked
        window.location.href = "index.html";
    } else {
        // Action to take when Cancel is clicked
        window.location.href = "index.html";
    }

    // Optional: Redirect to a result page
    // window.location.href = "result.html?score=" + score;
}
submitBtn.addEventListener("click", submitQuiz);
// -----------------------

let seconds = 60;

function startTimer() {

    let timer = setInterval(function () {

        seconds--;

        document.getElementById("time").innerHTML = "00:" + String(seconds).padStart(2, "0");

        if (seconds <= 0) {
            clearInterval(timer);   // Stop the timer
            submitQuiz();           // Automatically submit the quiz
        }

    }, 1000);

}
startTimer();