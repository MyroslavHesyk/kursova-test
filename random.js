// Маленька бібліотека випадковості. Її не змінюємо, лише користуємося

// random(6) дає випадкове число від 1 до 6
function random(max) {
    return Math.floor(Math.random() * max) + 1;
}

// pick(list) дає випадкову річ зі списку
function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
}
