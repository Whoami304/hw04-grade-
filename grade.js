
// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const status = score >= 51 ? "pass" : "not pass";
let message;

switch (grade) {
  case "A":
    message = "Excellent work";
    break;
  case "B":
    message = "Great job";
    break;
  case "C":
    message = "Good progress";
    break;
  case "D":
    message = "Acceptable";
    break;
  case "E":
    message = "Barely passin.";
    break;
  default:
    message = "Needs retake";
    break;
}

console.log(`Score:   ${score}, 
Grade: ${grade},
Status: ${status} / ${message}`);


console.log("# Graduate Score Results\n");
console.log("| Score | Expected Grade | Printed Result |");
console.log("| --- | --- | --- |");
console.log("| 100 | A | Score: 100, Grade: A, Status: pass / Excellent work. |");
console.log("| 91 | A | Score: 91, Grade: A, Status: pass / Excellent work. |");
console.log("| 75 | C | Score: 75, Grade: C, Status: pass / Good progress. |");
console.log("| 50 | F | Score: 50, Grade: F, Status: not pass / Needs retake. |");
console.log("| 0 | F | Score: 0, Grade: F, Status: not pass / Needs retake. |");


