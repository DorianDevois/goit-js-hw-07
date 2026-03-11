/* Завдання 4
 * Напиши скрипт управління формою логіна.
 */

const refs = Object.freeze({
  loginForn: document.querySelector('.login-form'),
});

refs.loginForn.addEventListener('submit', onSubmitLoginForm);

function onSubmitLoginForm(evt) {
  evt.preventDefault();

  const form = evt.currentTarget;
  const { email, password } = form.elements;

  const trimmedEmail = Boolean(email.value.trim());
  const trimmedPassword = Boolean(password.value.trim());

  if (!trimmedEmail || !trimmedPassword) {
    alert('All form fields must be filled in');
    return;
  }

  const formData = {
    email: trimmedEmail,
    password: trimmedPassword,
  };

  console.table(formData);

  form.reset();
}
