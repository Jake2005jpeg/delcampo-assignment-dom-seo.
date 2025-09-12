function changeText() {
    let para = document.getElementById("myParagraph");
    let options = [
        "Sleeping gives me peace and energy for the day.",
        "Gaming makes me explore new worlds and meet new friends.",
        "Both sleeping and gaming help me relax and enjoy life!",
        "Life is balanced with good sleep and fun games!"
    ];
    para.textContent = options[Math.floor(Math.random() * options.length)];
}


function addListItem() {
    let sleepList = document.getElementById("sleepList");
    let gameList = document.getElementById("gameList");

    let sleepHobbies = [
        "Napping in the afternoon",
        "Dreaming about adventures",
        "Power naps",
        "Sleeping late on weekends"
    ];

    let gameHobbies = [
        "Exploring RPG games",
        "Trying new game genres",
        "Competing online",
        "Playing co-op with friends"
    ];

    if (Math.random() > 0.5) {
        let newItem = document.createElement("li");
        newItem.textContent = sleepHobbies[Math.floor(Math.random() * sleepHobbies.length)];
        sleepList.appendChild(newItem);
    } else {
        let newItem = document.createElement("li");
        newItem.textContent = gameHobbies[Math.floor(Math.random() * gameHobbies.length)];
        gameList.appendChild(newItem);
    }
}

function removeHobby() {
    let sleepList = document.getElementById("sleepList");
    let gameList = document.getElementById("gameList");

    if (sleepList.lastChild) {
        sleepList.removeChild(sleepList.lastChild);
        alert("Removed one sleeping hobby!");
    } else if (gameList.lastChild) {
        gameList.removeChild(gameList.lastChild);
        alert("Removed one gaming hobby!");
    } else {
        alert("No more hobbies to remove.");
    }
}
