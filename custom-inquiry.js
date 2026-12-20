const form = document.querySelector("form");
const inquiryMessage = document.querySelector("#inquiry-message");

function onFormSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.target);
    const dataObject = Object.fromEntries(data.entries());
    console.log(dataObject);

inquiryMessage.textContent = `Thank you ${dataObject.name}! We appreciate your interest in ${dataObject.interest}. Your favorite coffee flavor is ${dataObject.flavor} and your comments are ${dataObject.comments}. We will soon contact you at ${dataObject.email} or ${dataObject.tel}.`;



    form.reset();
}

form.addEventListener("submit", onFormSubmit);