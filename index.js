// console.log("hello")

// const myFirstVariable = "hello"
// let mySecondVariable = 3

// mySecondVariable -= 3

// if (mySecondVariable > 0) {
//     console.log("supérieur à 0")
// } else {
//     console.log("non :'(")
// }

// document.addEventListener("click", () => {
//     console.log("mySecondVariables")
// })

let flipCount = 0
let support_text;
let hide_rest;
let should_transform;
let button_light;


document.addEventListener("DOMContentLoaded", () => {
    
    console.log("documentloaded")
    support_text = document.querySelector(".support-text")
    hide_rest = document.querySelector(".hide-next");
    should_transform = document.querySelector(".should-text");
    button_light = document.querySelector(".light-dark");

// BOUTON SUPPORT AU CLIC

    support_text.addEventListener("click", () => {
        flipCount += 1,
        console.log(flipCount)
        support_text.classList.remove("support-text")
        support_text.classList.add("on-click-support")
        
        hide_rest.classList.remove("hide-next")
        hide_rest.classList.add("show-next")
    })
    
// BOUTON SHOULD AU CLIC

    should_transform.addEventListener("click", () => {
        should_transform.classList.remove("should-text")
        should_transform.textContent = "must"        
    })

    button_light.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode")
    })

})