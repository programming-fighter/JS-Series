//global scope

// let languages = "Bangla";

// const show = () => {
//   console.log(languages);
// };

// show();

//local scope
// const show = () => {
//   let languages = "Bangla";
//   console.log(languages, "= Inside Function ");
// };

// show();

// console.log(languages, "= Outside  Function ");

//block scope
{
  let a = 10;
  const b = 20;
  var c = 30;
}

console.log(c);
console.log(a);
console.log(b);
