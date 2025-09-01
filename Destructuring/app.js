// const color = ["red", "blue", "green", "yellow", "white", "black", "orange", "purple", "pink", "brown"];


// const [firstColor, secondColor, thirdColor, ...rest] = color
// console.log(firstColor);  // Output: red
// console.log(secondColor); // Output: blue   
// console.log(thirdColor);  // Output: green

// console.log(rest);        // Output: [ 'yellow', 'white', 'black', 'orange', 'purple', 'pink', 'brown' ]
// console.log(rest.length); // Output: 7


// const color = ["red", "blue", "green", "yellow", "white", "black", "orange", "purple", "pink", "brown"];

// const [color3] = color.slice(2, 3);

// console.log(color3); // Output: green

// const {3 : color3} = color

// console.log(color3)


// // Object Destructioning Example

// const user = {
//     name : "Mihir Nirvikar",
//     age : 21,
//     isMarried : false,
//     isStudent : true,
//     address : {
//         city : "Mohadi",
//         street : {
//             houseNo : 100,
//             road : "Andhalgaon Road",
//             ward : "Tilak Ward",
//             pincode : 441909
//         },
//         state : "Maharashtra",    
//         country : "India"
//     },
//     contacts : {
//         email : "mihirnirvikar3@gmail.com",
//         phone : "9096474138"
//     }
// }


// // Single level Destructuring
// let {address} = user
// let {city} = address
// console.log(city)


// // Single level Destructuring
// const {city} = user.address
// console.log(city); // Output: Mohadi


// // Multilevel Destructuring
// const {address : {city}} = user
// console.log()


// // Multilevel Destructuring
// const {address: {street: {houseNo, road, ward, pincode}}} = user;
// console.log(houseNo); // Output: 100
// console.log(road);    // Output: Andhalgaon Road
// console.log(ward);    // Output: Tilak Ward
// console.log(pincode); // Output: 441909


// const user = { 
//     name : "Mihir Nirvikar",
//     age : 21, 
//     isStudent : true,
//     contacts : {
//         email : "mihirnirvikar3@gmail.com",
//         phone : "9096474138"
//     },
//     address : {
//         street : {
//             houseNo : 100,
//             road : "Andhalgaon Road",
//             ward : "Tilak Ward",
//         },
//         city : "Mohadi",
//         pincode : 441909,
//         state : "Maharashtra",    
//         country : "India"
//     }
// }


// const p = document.getElementById("p")
// const btn = document.getElementById("btn")   
// // btn.onclick = () => {
// //     p.innerText = JSON.stringify(user)
// // }

// btn.addEventListener("click", () => {
//     p.innerText = "AYUSH CHUTIYA AAHE"
//     p.style.color = "red"
// })


const args = process.argv

for(let i=2; i<args.length; i++){
    console.log(`hello to ${args[i]}`)
}
