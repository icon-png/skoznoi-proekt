const VALID_EMAIL = 'admin@example.com';
const VALID_PASSWORD = '123456';

const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberCheckbox = document.getElementById('remember');
const statusMessage = document.getElementById('status-message');
const savedInfo = document.getElementById('saved-info');
const socialButtons = document.querySelectorAll('.btn-social');

function validateFields(email, password) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    return 'Введите почту.';
  }
  if (!emailPattern.test(email)) {
    return 'Некорректный формат почты.';
  }
  if (!password) {
    return 'Введите пароль.';
  }
  if (password.length < 6) {
    return 'Пароль должен содержать минимум 6 символов.';
  }

  return '';
}

function showMessage(text, isError) {
  statusMessage.textContent = text;
  statusMessage.className = isError ? 'error' : 'success';
}

function loadSavedSession() {
  const savedEmail =
    localStorage.getItem('savedEmail') || sessionStorage.getItem('savedEmail');

  if (savedEmail) {
    emailInput.value = savedEmail;
    savedInfo.textContent = `Последний сохранённый логин: ${savedEmail}`;
    savedInfo.classList.remove('hidden');

    if (localStorage.getItem('savedEmail')) {
      rememberCheckbox.checked = true;
    }
  }
}

const triggerShake = () => {
  form.classList.remove('shake');
  void form.offsetWidth; // перезапуск анимации
  form.classList.add('shake');
};

const saveSession = (email, remember) => {
  if (remember) {
    localStorage.setItem('savedEmail', email);
    sessionStorage.removeItem('savedEmail');
  } else {
    sessionStorage.setItem('savedEmail', email);
    localStorage.removeItem('savedEmail');
  }

  savedInfo.textContent = `Последний сохранённый логин: ${email}`;
  savedInfo.classList.remove('hidden');
};

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  const validationError = validateFields(email, password);
  if (validationError) {
    showMessage(validationError, true);
    triggerShake();
    return;
  }

  if (email === VALID_EMAIL && password === VALID_PASSWORD) {
    showMessage('Вход выполнен успешно.', false);
    saveSession(email, rememberCheckbox.checked);
  } else {
    showMessage('Неверная почта или пароль.', true);
    triggerShake();
  }
});

socialButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const provider = button.dataset.provider;
    showMessage(`Авторизация через ${provider} пока недоступна.`, true);
  });
});

loadSavedSession();