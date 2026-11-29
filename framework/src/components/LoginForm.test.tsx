import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from './LoginForm';
import { useAuthStore } from '../store/useAuthStore';

describe('LoginForm', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    useAuthStore.getState().reset();
  });

  afterEach(() => {
    cleanup();
  });

  it('отображает основные поля и кнопку входа', () => {
    render(<LoginForm />);

    expect(screen.getByLabelText('Почта')).toBeInTheDocument();
    expect(screen.getByLabelText('Пароль')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument();
  });

  it('показывает ошибку при отправке пустой формы', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByText('Введите почту.')).toBeInTheDocument();
  });

  it('успешно выполняет вход с верными данными', async () => {
    const user = userEvent.setup();
    render(<LoginForm />);

    await user.type(screen.getByLabelText('Почта'), 'admin@example.com');
    await user.type(screen.getByLabelText('Пароль'), '123456');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByText('Вход выполнен успешно.')).toBeInTheDocument();
  });
});