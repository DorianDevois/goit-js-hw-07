/* Завдання 5
 * Напиши скрипт, який змінює колір фону елемента <body> через інлайн-стиль
 * по кліку на button.change-color і задає це значення кольору текстовим вмістом для span.color.
 */

const refs = {
  colorLabel: document.querySelector('.color'),
  changeColorBtn: document.querySelector('.change-color'),
};

refs.changeColorBtn.addEventListener('click', onClickChangeColorBtn);

function onClickChangeColorBtn() {
  const randomHexColor = getRandomHexColor();
  refs.colorLabel.textContent = randomHexColor;
  document.body.style.backgroundColor = randomHexColor;
}

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
