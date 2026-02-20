// Achievements Toggle
const achievementBtn = document.getElementById("achievementBtn");
const achievementText = document.getElementById("achievementText");

let visible = false;

achievementBtn.addEventListener("click", function () {
    if (!visible) {
        achievementText.innerHTML = `
            • A Grade in Elementary Grade Exam <br>
            • Overall 3rd Topper in College <br>
            • Completed the Entire 5-Year Abacus Course
        `;
        achievementBtn.textContent = "Show Less";
        visible = true;
    } else {
        achievementText.textContent =
            "Click below to view my key academic achievements.";
        achievementBtn.textContent = "More";
        visible = false;
    }
});

// Goals
const addGoalBtn = document.getElementById("addGoalBtn");
const removeGoalBtn = document.getElementById("removeGoalBtn");
const goalInput = document.getElementById("goalInput");
const goalList = document.getElementById("goalList");

addGoalBtn.addEventListener("click", function () {
    const text = goalInput.value.trim();
    if (text !== "") {
        const li = document.createElement("li");
        li.textContent = text;
        li.classList.add("mb-2", "p-2");
        li.style.backgroundColor = "#f8f9fa";
        li.style.borderRadius = "8px";
        goalList.appendChild(li);
        goalInput.value = "";
    }
});

removeGoalBtn.addEventListener("click", function () {
    if (goalList.lastElementChild) {
        goalList.removeChild(goalList.lastElementChild);
    }
});

// Theme
const themeButtons = document.querySelectorAll(".theme-btn");

themeButtons.forEach(button => {
    button.addEventListener("click", function () {
        const theme = this.dataset.theme;
        const header = document.querySelector(".header-bg");
        const footer = document.querySelector(".footer-bg");

        if (theme === "dark") {
            document.body.style.backgroundColor = "#121212";
            document.body.style.color = "#ffffff";
            header.style.backgroundColor = "#1f1f1f";
            footer.style.backgroundColor = "#1f1f1f";
        } else if (theme === "blue") {
            document.body.style.backgroundColor = "#e3f2fd";
        } else if (theme === "green") {
            document.body.style.backgroundColor = "#e8f5e9";
        } else {
            document.body.style.backgroundColor = "#f8edeb";
            document.body.style.color = "#333";
            header.style.backgroundColor = "#ffd6e0";
            footer.style.backgroundColor = "#cdb4db";
        }
    });
});