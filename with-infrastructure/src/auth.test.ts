import { describe, expect, it } from 'vitest';
import { VALID_CREDENTIALS, authenticate, validateFields } from './auth';

describe('validateFields', () => {
  it('возвращает ошибку при пустой почте', () => {
    expect(validateFields({ email: '', password: '123456' })).toBe(
      'Введите почту.'
    );
  });

  it('возвращает ошибку при коротком пароле', () => {
    expect(validateFields({ email: 'user@example.com', password: '123' })).toBe(
      'Пароль должен содержать минимум 6 символов.'
    );
  });

  it('возвращает пустую строку для корректных данных', () => {
    expect(validateFields(VALID_CREDENTIALS)).toBe('');
  });
});

describe('authenticate', () => {
  it('успешно авторизует при верных данных', () => {
    const result = authenticate(VALID_CREDENTIALS);
    expect(result.success).toBe(true);
  });

  it('возвращает ошибку при неверном пароле', () => {
    const result = authenticate({
      email: VALID_CREDENTIALS.email,
      password: 'wrongpassword',
    });
    expect(result.success).toBe(false);
  });
});ы