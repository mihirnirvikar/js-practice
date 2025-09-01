const user = {
    name : "Mihir Nirvikar",
    age : 21,
    isMarried : false,
    isStudent : true,
    address : {
        city : "Mohadi",
        street : {
            houseNo : 100,
            road : "Andhalgaon Road",
            ward : "Tilak Ward",
            pincode : 441909
        },
        state : "Maharashtra",    
        country : "India"
    },
    contacts : {
        email : "mihirnirvikar3@gmail.com",
        phone : "9096474138"
    }
}

console.log(user)

// let {city} = user.address
// console.log(city)
// city = "Mumbai"
// console.log(city)

const user2 = structuredClone(user)
user2.address.street.pincode = 441910

console.log(user2)
console.log(user)





// const {address : {city : usercity}} = user
// console.log(usercity)
