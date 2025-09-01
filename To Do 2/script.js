let todo = [];

let req = prompt("Please enter your request");

while(true){
    if(req == "quit"){
        console.log("quitting app");
        break;
    }

    if(req == "list"){
        console.log("-------------------")
        for(let i=0; i<todo.length; i++){
            console.log(i, todo[i]);
        }
        console.log("-------------------")
    }else if(req == "add"){
        let task = prompt("Enter task to the list");
        todo.push(task)
        console.log("Task is added")
    }else if(req == "remove"){
        let idx = prompt("Enter the index of the task: ");
        todo.splice(idx, 1);
        console.log("Task Removed");
    }
}