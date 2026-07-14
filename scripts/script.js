const form = document.getElementById("signupform");
const overlay = document.getElementById("overlay-modal")
const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.querySelector(".emailError");
const passwordError = document.querySelector(".passwordError");

function gotoQuiz() {
    window.location.href = "quiz.html";
}


form.addEventListener("submit", function validateForm(e) {
    e.preventDefault();

    console.log('is clicked')

    let isValid = true;

    // Email validation
    if (email.value === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    // Password validation
    if (password.value === "") {
        passwordError.textContent = "Please enter your password.";
        isValid = false;
    } else {
        passwordError.textContent = "";
    }

    // If everything is correct
    if (isValid) {
        overlay.style.display = 'flex'
    } else {
        alert("Something went wrong, Attempt Login again !!! ");
    }
});


