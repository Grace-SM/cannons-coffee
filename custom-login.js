const form = document.querySelector("form");
const loginMessage = document.querySelector("#login-message");

function onFormSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.target);
    const dataObject = Object.fromEntries(data.entries());



    loginMessage.textContent = `Welcome, ${dataObject.name}! You are logged in!`;


    form.reset();
}

form.addEventListener("submit", onFormSubmit);