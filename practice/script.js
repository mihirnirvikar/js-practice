let input = document.createElement('input')
let button = document.createElement("button")
button.innerHTML = "Click me"
let body = document.querySelector("body");
body.append(input)
body.append(button)

input.placeholder = "username"
button.id = "btn"  // button.setAttribute("id", "btn")

let btn = document.querySelector("#btn")
btn.classList.add("btn")

let h1 = document.createElement("h1")
h1.innerText = "DOM Practice"
body.append(h1)
h1.classList.add("h1-style")

let p = document.createElement("p")
body.append(p)
p.innerHTML = "Apna College <b> Delta </b> Practice"
// p.classList.add("p-style")

