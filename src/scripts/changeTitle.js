// This runs in the browser
console.log('"src/script/changeTitle.js" : loaded');

const button = document.getElementById('btn');
const message = document.getElementById('msg');
// on clicked again change the title
button.addEventListener('click', () => {

 message.textContent = message.textContent === "Hello World" 
    ? "Goodbye World" 
    : "Hello World";

});