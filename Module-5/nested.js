

const student = {
    name: "Programming Fighter",
    age: 25,
    phone: "25302636263",
    address: {
        street: "Dhaka",
        city: "Dhaka",
        country: "Bangladesh",
        road: "Uttara road-10",
        house:{
            houseNo: "House-15",
            floor: "3rd Floor",
            Hello:{
                msg: "Hello Programming Fighter"
            }
        }
    }
}

//do    t notation

// const result = student.address.house.Hello.msg;
// console.log(result)

//Destructuring
// const {msg} = student.address.house.Hello;
// console.log(msg, "desh")