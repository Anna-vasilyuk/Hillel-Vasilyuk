const form = document.querySelector("form");

const nameInput = document.querySelector("#name");
const messageInput = document.querySelector("#message");
const phoneInput = document.querySelector("#phone");
const emailInput = document.querySelector("#email");

const nameError = document.querySelector("#nameError");
const messageError = document.querySelector("#messageError");
const phoneError = document.querySelector("#phoneError");
const emailError = document.querySelector("#emailError");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  nameError.textContent = "";
  messageError.textContent = "";
  phoneError.textContent = "";
  emailError.textContent = "";

  let isValid = true;

  const name = nameInput.value;
  const message = messageInput.value;
  const phone = phoneInput.value;
  const email = emailInput.value;
  if (name.trim() === "") {
    nameError.textContent = "Name is required";
    isValid = false;
  }
  if (message.trim().length < 5) {
    messageError.textContent = "Message must be at least 5 characters long";
    isValid = false;
  }
  if (phone.trim() === "" || !phone.startsWith("+380")) {
    phoneError.textContent = "Please enter a valid Ukrainian phone number";
    isValid = false;
  }
  if (!email.includes("@") || !email.includes(".")) {
    emailError.textContent = "Please enter a valid email address";
    isValid = false;
  }
  if (isValid) {
    console.log({
      name,
      message,
      phone,
      email,
    });

    alert("Form submitted successfully!");
    form.reset();
  }
});
