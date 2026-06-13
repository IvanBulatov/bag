let button = document.querySelector(`#button`);
let input = document.querySelector(`#search`);
let validNode = document.querySelector(`#valid`);
let invalidNode = document.querySelector(`#invalid`);
let image = document.querySelector(`#image`);

let bag = {
    'летучая мышь': 'bat',
    'часы': 'clock',
    'ключи': 'key',
    'зелье': 'potion',
    'книга заклинаний': 'spellbook'
};


console.log(bag[`летучая крыса`])

if (bag[`летучая мышь`]) {
    console.log(`Нашли`)
} else {
    console.log(`Такого предмета нет`)
}


button.addEventListener(`click`, function () {
    let value = input.value;
    let item = bag[value];
    if (item) {
        input.classList.add(`is-valid`);
        input.classList.remove(`is-invalid`);
        image.classList.remove(`d-none`)
        image.src = `assets/${item}.png`
    } else {
        input.classList.remove(`is-valid`);
        input.classList.add(`is-invalid`);
        image.classList.add(`d-none`)

    }

})