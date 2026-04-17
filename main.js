console.log("Ginder Premium Large Business Card Loaded");

const card = document.getElementById('card')
let audio = new Audio('Marko Jack Punisher.mp3');


card.addEventListener('click', () => {
    audio.play();
})