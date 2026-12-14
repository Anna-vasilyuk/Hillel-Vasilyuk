const form = document.querySelector("form");

const nameInput = document.querySelector("#name");
const messageInput = document.querySelector("#message");
const phoneInput = document.querySelector("#phone");
const emailInput = document.querySelector("#email");

const nameError = document.querySelector("#nameError");
const messageError = document.querySelector("#messageError");
const phoneError = document.querySelector("#phoneError");
const emailError = document.querySelector("#emailError");

function getFormValues() {
  return {
    name: nameInput.value.trim(),
    message: messageInput.value.trim(),
    phone: phoneInput.value.trim(),
    email: emailInput.value.trim(),
  };
}
const phoneRegex = /^\+380\d{9}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const errorElements = [nameError, messageError, phoneError, emailError];
  errorElements.forEach((error) => {
    error.textContent = "";
  });

  let isValid = true;

  const { name, message, phone, email } = getFormValues();
  if (name === "") {
    nameError.textContent = "Name is required";
    isValid = false;
  }
  if (!emailRegex.test(email)) {
    emailError.textContent = "Please enter a valid email address";
    isValid = false;
  }
  if (message.length < 5) {
    messageError.textContent = "Message must be at least 5 characters long";
    isValid = false;
  }
  if (!phoneRegex.test(phone)) {
    phoneError.textContent = "Please enter a valid Ukrainian phone number";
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
