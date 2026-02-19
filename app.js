
const text = document.querySelector("#text")

function changeText() {
    document.getElementById("text").innerText = "Hello~DOM";
}
console.log(text)

console.log("Exercise 1: Change Heading Text")
const para = document.querySelector("#para")
function updateText(){
    document.getElementById("para").innerText = "This is new text"
}
console.log("Exercise 1: Change Heading Text")

function showName() {
    let userName = document.getElementById("name").value;
    document.getElementById("result").innerText = userName;
}

setTimeout(function() {
    document.getElementById("msg").innerText = "Welcome to JavaScript";
}, 3000);

function ChangeMessage(){
    document.getElementById("message").innerHTML = "Button Clicked";
}