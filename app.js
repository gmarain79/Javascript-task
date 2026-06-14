// Question 1: String operations
var userString = prompt("Enter a string:");

var uppercaseString = userString.toUpperCase();
var characterCount = userString.length;
var underscoredString = userString.replaceAll(" ", "_");

document.write("<h2>String Result</h2>");
document.write("Uppercase: " + uppercaseString + "<br>");
document.write("Number of characters: " + characterCount + "<br>");
document.write("Spaces replaced with underscores: " + underscoredString + "<br><br>");

console.log("Uppercase:", uppercaseString);
console.log("Number of characters:", characterCount);
console.log("Spaces replaced with underscores:", underscoredString);

// Question 2: Factorial using a loop
var number = Number(prompt("Enter a number to find its factorial:"));
var factorial = 1;

for (var i = number; i >= 1; i--) {
    factorial = factorial * i;
}

document.write("<h2>Factorial Result</h2>");
document.write(number + "! = " + factorial + "<br><br>");

console.log(number + "! =", factorial);

// Question 3: Decimal rounding
var decimalNumber = Number(prompt("Enter a decimal number:"));

var nearestInteger = Math.round(decimalNumber);
var twoDecimalPlaces = decimalNumber.toFixed(2);

document.write("<h2>Decimal Result</h2>");
document.write("Nearest integer: " + nearestInteger + "<br>");
document.write("Rounded to 2 decimal places: " + twoDecimalPlaces);

console.log("Nearest integer:", nearestInteger);
console.log("Rounded to 2 decimal places:", twoDecimalPlaces);
