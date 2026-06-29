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
            { text: "had", correct: false },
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

const questionElement = document.getElementsByClassName("questions");
const answerButton = document.getElementsByClassName("answer");
const previousButton = document.getElementsByClassName("btn2")
const nextButton = document.getElementsByClassName("btn3")
wa
startQuiz();


