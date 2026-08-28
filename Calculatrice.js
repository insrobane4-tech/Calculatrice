const display = document.getElementById('display');

function appendToDispplay(valeur) {
    display.value += valeur;
}

function clearDispplay() {
    display.value = '';
}

function calculer() {
    display.value = eval(display.value);
}