function hello(){
    setTimeout(() => {
        console.log("Hello  World!");
        
    }, 2000);
    bye();
}

function bye(){
    setTimeout(() => {
        console.log("Bye World!");
        
    }, 3000);
}

hello();
