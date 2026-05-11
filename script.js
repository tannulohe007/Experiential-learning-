const passwordBox = document.getElementById("password");
const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");

lengthSlider.addEventListener("input", () => {
  lengthValue.innerText = lengthSlider.value;
});

function generatePassword() {

  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "@#$%^&*()_+";

  let allChars = "";

  if (document.getElementById("uppercase").checked)
    allChars += upper;

  if (document.getElementById("lowercase").checked)
    allChars += lower;

  if (document.getElementById("numbers").checked)
    allChars += numbers;

  if (document.getElementById("symbols").checked)
    allChars += symbols;

  let password = "";

  for (let i = 0; i < lengthSlider.value; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  passwordBox.value = password;
}

function copyPassword() {

  navigator.clipboard.writeText(passwordBox.value);

  alert("Password Copied!");
}
generatePassword();
