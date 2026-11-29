// === Константы и захардкоженные данные ===
const VALID_CREDENTIALS = {
  email: 'student@js2026.ru',
  password: 'Password123',
};

const STORAGE_KEY = 'js2026_auth_session';

// === Элементы DOM ===
const authCard = document.getElementById('auth-card');
const profileCard = document.getElementById('profile-card');
const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberCheckbox = document.getElementById('remember-me');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('passwconst VALID_EMAIL = 'admin@example.com';
const VALID_PASSWORD = '123456';

const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberCheckbox = document.getElementById('remember');
const statusMessage = document.getElementById('status-message');
const savedInfo = document.getElementById('saved-info');
const socialButtons = document.querySelectorAll('.btn-social');

// Именованная функция: валидация полей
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

// Именованная функция: вывод сообщения пользователю
function showMessage(text, isError) {
  statusMessage.textContent = text;
  statusMessage.className = isError ? 'error' : 'success';
}

// Именованная функция: загрузка сохранённого логина при открытии страницы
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

// Стрелочная функция: запуск keyframe-анимации тряски
const triggerShake = () => {
  form.classList.remove('shake');
  void form.offsetWidth; // перезапуск анимации
  form.classList.add('shake');
};

// Стрелочная функция: сохранение данных сессии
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

// Обработчик отправки формы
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

// Обработчики для кнопок соцсетей
socialButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const provider = button.dataset.provider;
    showMessage(`Авторизация через ${provider} пока недоступна.`, true);
  });
});

// Восстанавливаем сохранённые данные при загрузке
loadSavedSession();ord-error');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');
const togglePasswordBtn = document.getElementById('toggle-password');
const logoutBtn = document.getElementById('logout-btn');
const socialButtons = document.querySelectorAll('.social-btn');
const secretLogo = document.getElementById('secret-logo');
const hintLink = document.getElementById('hint-link');
const toggleSnowBtn = document.getElementById('toggle-snow-btn');

// Элементы профиля
const savedEmailEl = document.getElementById('saved-email');
const savedProviderEl = document.getElementById('saved-provider');
const savedStorageEl = document.getElementById('saved-storage');
const savedTimeEl = document.getElementById('saved-time');

// === Именованные функции (валидация и работа с UI) ===

function validateEmail(email) {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Введите электронную почту';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return 'Некорректный формат почты (пример: user@domain.ru)';
  }
  return '';
}

function validatePassword(password) {
  if (!password) {
    return 'Введите пароль';
  }
  if (password.length < 8) {
    return 'Пароль должен содержать минимум 8 символов';
  }
  if (!/\d/.test(password) || !/[a-zA-Zа-яА-Я]/.test(password)) {
    return 'Пароль должен содержать хотя бы одну букву и одну цифру';
  }
  return '';
}

function setFieldError(inputEl, errorEl, message) {
  errorEl.textContent = message;
  if (message) {
    // Сбрасываем атрибут для повторного запуска keyframe-анимации shake
    inputEl.removeAttribute('data-invalid');
    void inputEl.offsetWidth;
    inputEl.setAttribute('data-invalid', 'true');
  } else {
    inputEl.removeAttribute('data-invalid');
  }
}

function showStatus(message, type) {
  formStatus.textContent = message;
  formStatus.className = 'status-message';
  if (message) {
    formStatus.classList.add('visible', type);
  }
}

function saveSession(sessionData, remember) {
  // Важно: пароль НИКОГДА не сохраняем в Web Storage!
  // Сохраняем только безопасные метаданные сессии и имитацию токена.
  const payload = JSON.stringify({
    email: sessionData.email,
    provider: sessionData.provider,
    loginTime: new Date().toLocaleString('ru-RU'),
    storageType: remember ? 'localStorage (постоянная)' : 'sessionStorage (до закрытия вкладки)',
    token: 'mock_jwt_' + Math.random().toString(36).slice(2),
  });

  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);

  if (remember) {
    localStorage.setItem(STORAGE_KEY, payload);
  } else {
    sessionStorage.setItem(STORAGE_KEY, payload);
  }
}

function loadSession() {
  const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function renderProfile(session) {
  savedEmailEl.textContent = session.email;
  savedProviderEl.textContent = session.provider;
  savedStorageEl.textContent = session.storageType;
  savedTimeEl.textContent = session.loginTime;

  authCard.classList.add('hidden');
  profileCard.classList.remove('hidden');
}

// === Стрелочные функции (обработчики событий) ===

const setLoadingState = (isLoading) => {
  submitBtn.disabled = isLoading;
  submitBtn.classList.toggle('loading', isLoading);
  submitBtn.querySelector('.btn-text').textContent = isLoading ? 'Проверка...' : 'Войти';
};

const handleFormSubmit = (event) => {
  event.preventDefault();
  showStatus('', '');

  const email = emailInput.value;
  const password = passwordInput.value;

  const emailErr = validateEmail(email);
  const passwordErr = validatePassword(password);

  setFieldError(emailInput, emailError, emailErr);
  setFieldError(passwordInput, passwordError, passwordErr);

  if (emailErr || passwordErr) {
    showStatus('Исправьте ошибки в форме перед отправкой', 'error');
    return;
  }

  setLoadingState(true);

  // Имитация задержки ответа сервера
  setTimeout(() => {
    setLoadingState(false);

    const isValid =
      email.trim().toLowerCase() === VALID_CREDENTIALS.email.toLowerCase() &&
      password === VALID_CREDENTIALS.password;

    if (!isValid) {
      setFieldError(emailInput, emailError, '');
      setFieldError(passwordInput, passwordError, 'Неверный логин или пароль');
      showStatus('Неверные учётные данные. Нажмите «Подсказка» в шапке.', 'error');
      return;
    }

    showStatus('Успешный вход! Перенаправление...', 'success');
    launchConfetti();

    saveSession(
      { email: email.trim(), provider: 'Почта и пароль' },
      rememberCheckbox.checked
    );

    setTimeout(() => {
      const session = loadSession();
      if (session) renderProfile(session);
      loginForm.reset();
      showStatus('', '');
    }, 900);
  }, 800);
};

// Живая очистка ошибок при вводе
emailInput.addEventListener('input', () => {
  if (emailInput.hasAttribute('data-invalid')) {
    setFieldError(emailInput, emailError, validateEmail(emailInput.value));
  }
});

passwordInput.addEventListener('input', () => {
  if (passwordInput.hasAttribute('data-invalid')) {
    setFieldError(passwordInput, passwordError, validatePassword(passwordInput.value));
  }
});

// Переключение видимости пароля
togglePasswordBtn.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  togglePasswordBtn.textContent = isPassword ? 'Скрыть' : 'Показать';
});

// Обработка кнопок соцсетей
socialButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const provider = btn.dataset.provider;
    showStatus(`Вход через ${provider}...`, 'info');
    launchConfetti();

    setTimeout(() => {
      saveSession(
        { email: `oauth_user@${provider.toLowerCase()}.com`, provider },
        rememberCheckbox.checked
      );
      renderProfile(loadSession());
      showStatus('', '');
    }, 650);
  });
});

// Выход из аккаунта
logoutBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
  profileCard.classList.add('hidden');
  authCard.classList.remove('hidden');
  showStatus('Вы вышли из системы', 'info');
});

// Подсказка в шапке
hintLink.addEventListener('click', (event) => {
  event.preventDefault();
  showStatus(
    `Демо-доступ: ${VALID_CREDENTIALS.email} / ${VALID_CREDENTIALS.password}`,
    'info'
  );
});

// Пасхалка: 5 кликов по логотипу запускают конфетти и подставляют верные данные
let logoClicks = 0;
let clickResetTimer = null;

secretLogo.addEventListener('click', () => {
  logoClicks += 1;
  clearTimeout(clickResetTimer);
  clickResetTimer = setTimeout(() => {
    logoClicks = 0;
  }, 1500);

  if (logoClicks === 5) {
    logoClicks = 0;
    emailInput.value = VALID_CREDENTIALS.email;
    passwordInput.value = VALID_CREDENTIALS.password;
    rememberCheckbox.checked = true;
    setFieldError(emailInput, emailError, '');
    setFieldError(passwordInput, passwordError, '');
    showStatus('Пасхалка найдена! Данные автоматически заполнены.', 'success');
    launchConfetti();
  }
});

loginForm.addEventListener('submit', handleFormSubmit);

// Проверка сохранённой сессии при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
  const existingSession = loadSession();
  if (existingSession) {
    renderProfile(existingSession);
  }
});

// === Бонус: Снежинки на фоне и Конфетти (Canvas) ===
const canvas = document.getElementById('fx-canvas');
const ctx = canvas.getContext('2d');
let snowEnabled = true;

const resizeCanvas = () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
};
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Снежинки
const snowflakes = Array.from({ length: 55 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  radius: Math.random() * 2.5 + 1,
  speedY: Math.random() * 0.9 + 0.4,
  speedX: (Math.random() - 0.5) * 0.5,
  opacity: Math.random() * 0.5 + 0.25,
}));

// Конфетти
let confettiPieces = [];
const confettiColors = ['#38bdf8', '#818cf8', '#f472b6', '#34d399', '#fbbf24'];

function launchConfetti() {
  for (let i = 0; i < 90; i += 1) {
    confettiPieces.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -12 - 3,
      size: Math.random() * 7 + 4,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      life: 1,
    });
  }
}

toggleSnowBtn.addEventListener('click', () => {
  snowEnabled = !snowEnabled;
  toggleSnowBtn.textContent = snowEnabled ? 'Снег: ВКЛ' : 'Снег: ВЫКЛ';
});

const animateFx = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (snowEnabled) {
    snowflakes.forEach((flake) => {
      flake.y += flake.speedY;
      flake.x += flake.speedX;
      if (flake.y > canvas.height) {
        flake.y = -5;
        flake.x = Math.random() * canvas.width;
      }
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
      ctx.fill();
    });
  }

  confettiPieces = confettiPieces.filter((p) => p.life > 0);
  confettiPieces.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.32; // гравитация
    p.rotation += p.rotationSpeed;
    p.life -= 0.012;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });

  requestAnimationFrame(animateFx);
};

animateFx();