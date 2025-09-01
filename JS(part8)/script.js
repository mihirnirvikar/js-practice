// let arr = [1,2,3,4,5]

// const sum = (arr) => {
//     let total = 0;
//     for(el of arr){
//         total += el*el
//     }

//     let avgSum = total / arr.length
//     return avgSum
// }

// console.log(sum(arr))


// // 1

// let square = arr.map((el) => el*el)
// console.log(square)

// let sum = square.reduce((acc, current) => {
//     return acc + current
// },0) 

// console.log(sum)

// let avg = sum / arr.length
// console.log(avg)

// // 2

// const newArr = arr.map((el) => el + 5)
// console.log(newArr)


// // 3

let arr = ["m", "i", "h", "i", "r"]

const newArr= arr.map((el) => {
    return el.toUpperCase()
})

console.log(newArr)