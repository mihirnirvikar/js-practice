// let arr = [1,2,3,4,5]

// const avgArr = (arr) => {
//     let total = 0
//     for(el of arr){
//         total = total + el
//     }

//     return total/arr.length
// }

// console.log(avgArr(arr));


// const even = (a) => {
//     if(a % 2 == 0){
//         return "Even";
//     }else{
//         return "Odd";
//     }
// }

// console.log(even(10))

const object= {
    message:'Hello,World!',
    logMessage(){
        console.log(this.message);
    }
};

setTimeout(object.logMessage,1000);