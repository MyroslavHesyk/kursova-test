// Темна тема
function switchTheme() {
    document.body.classList.toggle("dark");
}

// Погладити
let likes = 0;

function like() {
    likes = likes + 1;
    document.querySelector("#likes").textContent = likes;
}

// Відповіді Персика
let answers = ["Мур! Так.", "Фр-р. Ні.", "Спершу погодуй.", "Спитай після сну.", "Мені однаково."];

function ask() {
    document.querySelector("#answer").textContent = pick(answers);
}
