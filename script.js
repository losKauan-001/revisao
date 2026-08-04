let h1 = document.querySelector("h1"); 
let button = document.querySelector("button"); 
let boolean = false

function click(){
    boolean = !boolean
    if (boolean == true){
        h1.textContent = "Eu fui alterado"
    } else {
        h1.textContent = "Seja bem vindo"
    }
    
}

button.addEventListener("click", click);