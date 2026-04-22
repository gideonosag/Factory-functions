"use strict";

function createElement(type, text, color) {
  const element = document.createElement(type);
  element.innerText = text;
  element.style.color = color;

  return {
    element,
    setText(text) {
      element.innerText = text;
    },
    setColor(color) {
      element.style.color = color;
    },
  };
}

const resultOne = createElement("h4", "Portfolio Webpage", "black");

// Changing eading one text content
resultOne.setText("Hi, I am ");
console.log(resultOne.element.innerText);

const resultTwo = createElement("h2", "Gideon Efosa", "black");
console.log(resultTwo.element.innerText);

const resultThree = createElement("p", "Software Engineer", "black");
console.log(resultThree.element.innerText);

const resultFour = createElement(
  "footer",
  "Contact-Me: gideonefosa10@gmail.com",
  "black",
);
console.log(resultFour.element.innerText);
