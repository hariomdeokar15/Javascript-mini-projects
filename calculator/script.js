

//Numbers Butttons Id Selector
const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");
const four = document.getElementById("fore");
const five = document.getElementById("five");
const six = document.getElementById("six");
const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const zero = document.getElementById("zero");

//other Id selectors
const screen = document.getElementById("screen");
const clear = document.getElementById("clear");
const answer = document.getElementById("answer");
const operation = document.getElementById("operation");


//Operations Id Slector
const addition = document.getElementById("plus");
const substraction = document.getElementById("substraction");
const multiplication = document.getElementById("multiply");
const devision = document.getElementById("devide");

//Operatos
const add = "+";
const sub = "-";
const mul = "x";
const divide = "/";

//Numbers
const onetext = 1;
const twotext = 2;
const threetext = 3;
const fourtext = 4;
const fivetext = 5;
const sixtext = 6;
const seventext = 7;
const eighttext = 8;
const ninetext = 9;
const zerotext = 0;

function calculator(number, operator, numberBtn, operationBtn) {
   let num = number;
   numberBtn.addEventListener('click', function () {
      screen.innerHTML = `<div class="screencontent">${number}</div>`;

   });
   operationBtn.addEventListener('click', function () {
      operation.textContent = operator;
      num = number;
   });
   let opt = operator;

   switch (opt) {
      case "+":
         num += num;
         screen.innerHTML = `<div class="screencontent">${num}</div>`;
         break;

      case "-":
         num -= num;
         screen.innerHTML = `<div class="screencontent">${num}</div>`;
         break;

      case "*":
         num *= num;
         screen.innerHTML = `<div class="screencontent">${num}</div>`;
         break;

      case "/":
         if (num !== 0) {
            num /= num;
            screen.innerHTML = `<div class="screencontent">${num}</div>`;
         } else {
            console.log("Error: Cannot divide by zero");
            screen.innerHTML = `<div class="screencontent">${num}</div>`;
         }
         break;

      default:
         console.log("Invalid operator");

   }




}
calculator(onetext, add, one, addition);
calculator(onetext, substraction, one, addition);
calculator(onetext, add, one, addition);
calculator(onetext, add, one, addition);