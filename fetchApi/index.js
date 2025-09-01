const Btn = document.querySelector('#btn');
const img = document.querySelector('#img');
const url = 'https://dog.ceo/api/breeds/image/random';

// Btn.addEventListener('click', () => {
    
//     fetch(url)
//     .then(response => {
//         return response.json();
//     })
//     .then(data => {
//         console.log(data.message);
//         img.src = data.message;
//     })
//     .catch(err => {
//         console.log(err);
//     })
    
//     setTimeout(() => {
//        console.log("hello"); 
//     }, );
// }) 

const p = new Promise((resolve, reject) => {
    if(resolve){
        console.log("Promise Resolved");
        return resolve("Promise Resolved");
    }else{
        console.log("Promise Rejected");
        return reject("Promise Rejected");
    }
})

setTimeout(() => {
    console.log("Hello");
})

p.then((data) => {
    console.log(data);    
}).catch((err) => {
    console.log(err);
})


