/* Завдання 3
 * Напиши скрипт, який під час набору тексту в інпуті input#name-input (подія input)
 * підставляє його поточне значення в span#name-output як ім'я для привітання.
 * Обов'язково очищай значення в інпуті по краях від пробілів.
 * Якщо інпут порожній або містить лише пробіли,
 * то замість імені у спан має підставлятися рядок "Anonymous"
 */

const refs = {
  inputName: document.querySelector('#name-input'),
  outputName: document.querySelector('#name-output'),
};

refs.inputName.addEventListener('input', onChangeInputName);

function onChangeInputName(evt) {
  const DEFAULT_NAME = 'Anonymous';
  const normalizedName = evt.currentTarget.value.trim();

  refs.outputName.textContent = normalizedName || DEFAULT_NAME;
}
