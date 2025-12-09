let isUnlocked = false;

const form = document.getElementById("password-form");
const input = document.getElementById("password-input");
const message = document.getElementById("message");

function checkAccess() {
    return isUnlocked;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (checkAccess()) {
        message.textContent = "Korrekt! Du hast Level A geschafft. Weiterleitung in 2 Sekunden…";
        message.className = "success";

        setTimeout(() => {
            // TODO: Zielseite anpassen, sobald Level B existiert 😄
            window.location.href = "level-b.html";
        }, 2000);

    } else {
        message.textContent = "Falsches Passwort ❌";
        message.className = "error";
    }

    input.value = "";
});
