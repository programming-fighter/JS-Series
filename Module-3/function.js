// function declaration

// function firstFunctionInJs (){
//    console.log("Hello World")
// }

// firstFunctionInJs()

// function expression
// let secondFunctionInJs = function(){
//     console.log("Hello World2")
// }

// secondFunctionInJs()

// declartion
let x = 5;
let y = 10;

function sumTwoNumber(x, y) {
  let sum;
  sum = x + y;
  return sum;
}

let result = sumTwoNumber(x, y);
console.log(result);

// expression

let sumTwoNumber2 = function (x, y) {
  let sum;
  sum = x + y;
  return sum;
};

let result2 = sumTwoNumber2((x = 20), (y = 50));

console.log(result2)
