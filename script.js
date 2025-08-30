const textArray = ["welcome to my portfolio", "I am an AI Developer", "I love coding", "I build web apps"];
const typingSpeed = 100;
const erasingSpeed = 50;
const delayBetweenWords = 1500;

let textIndex = 0;
let charIndex = 0;

function type() {
  const element = document.getElementById("typewriter");
  if (charIndex < textArray[textIndex].length) {
    element.textContent += textArray[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingSpeed);
  } else {
    setTimeout(erase, delayBetweenWords);
  }
}

function erase() {
  const element = document.getElementById("typewriter");
  if (charIndex > 0) {
    element.textContent = textArray[textIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingSpeed);
  } else {
    textIndex = (textIndex + 1) % textArray.length;
    setTimeout(type, typingSpeed);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(type, delayBetweenWords);
});