/**
* @author Evan Maddicks
* @version 1.0.0
* @date 2025-11-26
* @fileoverview this program evaluates a student's performance based on given grades in percentages
*/
//Constants
const numMarksString: string | null = prompt("How many marks will you enter today?");
const numMarks: number = Number(numMarksString);

let total: number = 0;

//Process marks using a for loop
for (let i = 1; i <= numMarks; i++) {
  const markString: string | null = prompt(`Enter mark ${i}:`);
  const mark: number = Number(markString);
  total += mark;
}

//Calculate the average
const average: number = total / numMarks;

//Display output
console.log(`You have entered ${numMarks} marks. The student's average is ${average.toFixed(0)}%.`);

//Evaluate Performance
if (average <= 49) {
  console.log("The student is failing.");
} else if (average >= 50 && average <= 69) {
  console.log("The student's performance is just under average.");
} else if (average >= 70 && average <= 79) {
  console.log("The student's performance is about average.");
} else if (average >= 80) {
  console.log("The student is on the honour roll.");
}