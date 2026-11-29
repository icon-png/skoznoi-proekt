import './style.css';
import { authenticate, loadSessionEmail, saveSessionEmail } from './auth';

const form = document.querySelector<HTMLFormElement>('#login-form');
const emailInput = document.querySelector<HTMLInputElement>('#email');
const passwordInput = document.querySelector<HTMLInputElement>('#password');
const rememberCheckbox = document.querySelector<HTMLInputElement>('#remember');
const statusMessage = document.querySelector<HTMLDivElement>('#status-message');
const savedInfo = document.querySelector<HTMLDivElement>('#saved-info');
const socialButtons =
  document.querySelectorAll<HTMLButtonElement>('.btn-social');

function showMessage(text: string, isError: boolean): void {
  if (!statusMessage) return;
  statusMessage.textContent = text;
  statusMessage.className = isError ? 'error' : 'success';
}

function showSavedEmail(email: string): void {
  if (!savedInfo) return;
  savedInfo.textContent = `Последний сохранённый логин: ${email}`;
  savedInfo.classList.remove('hidden');
}

const triggerShake = (): void => {
  if (!form) return;
  form.classList.remove('shake');
  form.getBoundingClientRect();
  form.classList.add('shake');
};

function initSavedSession(): void {
  const { email, isPersistent } = loadSessionEmail(
    localStorage,
    sessionStorage
  );

  if (email && emailInput && rememberCheckbox) {
    emailInput.value = email;
    rememberCheckbox.checked = isPersistent;
    showSavedEmail(email);
  }
}

if (form && emailInput && passwordInput && rememberCheckbox) {
  form.addEventListener('submit', (event: SubmitEvent) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    const result = authenticate({ email, password });
    showMessage(result.message, !result.success);

    if (result.success) {
      saveSessionEmail(
        email,
        rememberCheckbox.checked,
        localStorage,
        sessionStorage
      );
      showSavedEmail(email);
    } else {
      triggerShake();
    }
  });
}

socialButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const provider = button.dataset.provider ?? 'соцсеть';
    showMessage(`Авторизация через ${provider} пока недоступна.`, true);
  });
});

initSavedSession();
