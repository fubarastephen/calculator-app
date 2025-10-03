const screenInput = document.querySelector("#screen input");
const screenResult = document.querySelector("#screen h2");
const buttons = document.querySelectorAll("button");

const API = " "

let currentInput = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent.trim();

    if (value === "CLEAR") {
      currentInput = "";
      screenInput.value = "";
      screenResult.textContent = "0";
    } else if (value === "DELETE") {
      currentInput = currentInput.slice(0, -1);
      screenInput.value = currentInput;
    } else if (value === "=") {
      try {
        let expression = currentInput.replace(/x/g, "*").replace(/÷/g, "/");
        let result = eval(expression);
        screenResult.textContent = result;
      } catch (error) {
        screenResult.textContent = "Maths error";
      }
    } else {
      currentInput += value;
      screenInput.value = currentInput;
    }
  });
});

const quoteText = document.getElementById("quote");
const authorElement = document.getElementById("author");
const loadingElement = document.querySelector(".spinner-border");
let quoteData = [];

async function fetchQuote() {
  try {
    loadingElement.classList.remove("d-none");
    quoteText.textContent = "";
    authorElement.textContent = "";

    const response = await fetch(API);
    if (!response.ok) throw new Error("Failed to fetch quote");
    const data = await response.json();
    loadingElement.classList.add("d-none");
    showRandomQuote();
  } catch (error) {
    loadingElement.classList.add("d-none");
    quoteText.textContent = "An error occurred. Please try again later.";
    console.error("Error fetching quote:", error);
    authorElement.textContent = "";
  }
}

function showRandomQuote() {
  if (quoteData.length === 0) return;
  loadingElement.classList.add("d-none");
  const randomIndex = Math.floor(Math.random() * quoteData.length);
  const seletedQuote = quoteData[randomIndex];
  quoteText.textContent = `${seletedQuote.quote}`;
  authorElement.textContent = `${seletedQuote.quote}`;

  fetchQuote();
  setInterval(showRandomQuote, 1000);
}
