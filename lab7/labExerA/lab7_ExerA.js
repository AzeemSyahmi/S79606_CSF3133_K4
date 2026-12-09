let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(showSlides, 3000);
}

showSlides();


let progress = 0;
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");
const progressContainer = document.getElementById("progressContainer");


function updateProgress() {
    progressBar.style.width = progress + "%";
    percentText.textContent = progress + "%";
    progressContainer.setAttribute("aria-valuenow", progress);

    if (progress === 100) {
        message.textContent = "Registration full!";
        joinButton.disabled = true;
    } else {
        message.textContent = "";
        joinButton.disabled = false;
    }
}


joinButton.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        updateProgress();
    }
});

resetButton.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (button) {
    button.addEventListener("click", function () {

        const panel = this.nextElementSibling;

        if (panel.style.display === "block") {
            panel.style.display = "none";
            this.setAttribute("aria-expanded", "false");
        } else {
            panel.style.display = "block";
            this.setAttribute("aria-expanded", "true");
        }
    });
});
