// Playing the jungle sound on the first click
document.addEventListener("click", function() {
    var jungleSound = new Audio("./sounds/jungle1.mp3");
    jungleSound.play();
}, { once: true });

// Creating all buttons array
var buttons = document.querySelectorAll(".jungle");

// Detecting mouse clicks
for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function() {
        var buttonInnerHTML = this.innerHTML;
        makeSound(buttonInnerHTML);
        buttonAnimation(buttonInnerHTML);
    });
}

// Detecting keyboard presses
document.addEventListener("keypress", function(event) {
    makeSound(event.key);
    buttonAnimation(event.key);
});

// Playing the relevant animal sound
function makeSound(key) {
    switch (key.toLowerCase()) {
        case "c":
            playAnimalSound("./sounds/cat.mp3");
            break;

        case "d":
            playAnimalSound("./sounds/dog.mp3");
            break;

        case "t":
            playAnimalSound("./sounds/tiger.mp3");
            break;

        case "w":
            playAnimalSound("./sounds/whale.mp3");
            break;

        case "b":
            playAnimalSound("./sounds/bear.mp3");
            break;

        case "m":
            playAnimalSound("./sounds/monkey.mp3");
            break;

        case "h":
            playAnimalSound("./sounds/human.mp3");
            break;

        default:
            alert("No such animal type!");
    }
}

// Button animation
function buttonAnimation(currentKey) {
    var animal;

    switch (currentKey.toLowerCase()) {
        case "c":
            animal = "cat";
            break;
        case "d":
            animal = "dog";
            break;
        case "t":
            animal = "tiger";
            break;
        case "w":
            animal = "whale";
            break;
        case "b":
            animal = "bear";
            break;
        case "m":
            animal = "monkey";
            break;
        case "h":
            animal = "human";
            break;
        default:
            return;
    }

    var activeButton = document.querySelector("." + animal);

    activeButton.classList.add("pressed");

    setTimeout(function() {
        activeButton.classList.remove("pressed");
    }, 100);
}

// Advanced feature - not learned in class.
// This function uses the HTML5 Audio API to prevent
// multiple animal sounds from playing simultaneously.
// It stops and resets the previous sound before
// playing a new one, improving the user experience.

var currentAudio = null;

function playAnimalSound(soundPath) {
    if (currentAudio !== null) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    currentAudio = new Audio(soundPath);
    currentAudio.play();
}
