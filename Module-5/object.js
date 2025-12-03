

const student = {
    name: "Programming Fighter",
    age: 25,
    phone: "25302636263",
    address: "Dhaka, Bangladesh"
}


// Dot Notation 

// console.log(student.name)
// console.log(student.age)
// console.log(student.address)
// console.log(student.phone)


//Bracket Notation

// console.log(student["name"])
// console.log(student["age"])
// console.log(student["phone"])


//Find all key

// const keys = Object.keys(student)
// console.log(keys)


// find al l values
//  const keys = Object.values(student)
//  console.log(keys)

// find all key and values
//  const entries = Object.entries(student)
// console.log(entries)

// Destructuring
const {name, age} = student;
console.log(name, age)