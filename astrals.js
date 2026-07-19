let number = 0;
const text = document.getElementById('texte');
const btnAdd = document.getElementById('btn-add');
const btnRemove = document.getElementById('btn-remove');

btnAdd.addEventListener('click', () => {
    number++;
    text.textContent = number;
});
btnRemove.addEventListener('click', () => {
    number--;
    text.textContent = number;
});