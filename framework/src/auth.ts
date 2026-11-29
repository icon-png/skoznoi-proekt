import type { AuthResult, Credentials, SessionStorageAdapter } from './types';

export const VALID_CREDENTIALS: Credentials = {
  email: 'admin@example.com',
  password: '123456',
};

export const STORAGE_KEY = 'savedEmail';

export function validateFields({ email, password }: Credentials): string {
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

export function authenticate(credentials: Credentials): AuthResult {
  const validationError = validateFields(credentials);
  if (validationError) {
    return { success: false, message: validationError };
  }

  if (
    credentials.email === VALID_CREDENTIALS.email &&
    credentials.password === VALID_CREDENTIALS.password
  ) {
    return { success: true, message: 'Вход выполнен успешно.' };
  }

  return { success: false, message: 'Неверная почта или пароль.' };
}

export function saveSessionEmail(
  email: string,
  remember: boolean,
  persistentStorage: SessionStorageAdapter,
  temporaryStorage: SessionStorageAdapter
): void {
  if (remember) {
    persistentStorage.setItem(STORAGE_KEY, email);
    temporaryStorage.removeItem(STORAGE_KEY);
  } else {
    temporaryStorage.setItem(STORAGE_KEY, email);
    persistentStorage.removeItem(STORAGE_KEY);
  }
}

export function loadSessionEmail(
  persistentStorage: SessionStorageAdapter,
  temporaryStorage: SessionStorageAdapter
): { email: string | null; isPersistent: boolean } {
  const persistentEmail = persistentStorage.getItem(STORAGE_KEY);
  if (persistentEmail) {
    return { email: persistentEmail, isPersistent: true };
  }

  return {
    email: temporaryStorage.getItem(STORAGE_KEY),
    isPersistent: false,
  };
}
