// ===== 5. Progress bar: +25% for each filled field =====
const fields = document.querySelectorAll("#signup input, #signup select");
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const statusMsg = document.getElementById("status");

// Count filled fields and update bar, percentage text and message
function updateProgress() {
    let filled = 0;
    fields.forEach(function (field) {
        if (field.value.trim() !== "") { filled++; } // empty select value counts as not filled
    });
    const value = filled * 25; // 4 fields, 25% each
    bar.style.width = value + "%";
    percent.textContent = value + "%";
    statusMsg.textContent = (value === 100) ? "Ready to submit!" : "";
}

// Update on every change so clearing a field lowers the progress
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// ===== Form submit: show a confirmation instead of reloading =====
document.getElementById("signup").addEventListener("submit", function (event) {
    event.preventDefault(); // all fields are already checked by "required"
    statusMsg.textContent = "Thank you for joining KampusFit!";
    this.reset();
    bar.style.width = "0";
    percent.textContent = "0%";
});

// ===== 3. Contact button: open an e-mail to the coach =====
document.getElementById("contact").addEventListener("click", function () {
    window.location.href = "mailto:kampusfit@example.com?subject=KampusFit%20Enquiry";
});