export const form = document.getElementById("loginForm");

export function getInputs() {
    return form.querySelectorAll("input");
}

export function showAlert(message) {
    alert(message);
}

export function focusInput(input) {
    input.focus();
}