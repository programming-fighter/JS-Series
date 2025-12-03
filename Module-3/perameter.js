//Single perameter

// const first = (x) => x;
// console.log(first((x = "hello Programming Fighter")));

//Multiple perameter

// const second = (x, y, z, e, f) => x + y * z + e - f;
// const result = second((x = 32), (y = 43), (z = 21), (e = 5), (f = 120));
// console.log("Result From second function", result);

// No perameter

// const first2 = () => "hello Programming Fighter";
// console.log(first2());

const myFunc = (n) => {
  for (let i = 0; i <= n; i++) {
    console.log(i, "Hello World");
  }
};

myFunc(50);
