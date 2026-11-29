import { useEffect, useRef } from 'react';
import type { FormEvent } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import type { SocialProvider } from '../types';
import { FormField } from './FormField';
import { SocialButtons } from './SocialButtons';

const SOCIAL_PROVIDERS: SocialProvider[] = ['VK', 'Google'];

export function LoginForm() {
  const email = useAuthStore((state) => state.email);
  const password = useAuthStore((state) => state.password);
  const remember = useAuthStore((state) => state.remember);
  const savedEmail = useAuthStore((state) => state.savedEmail);
  const statusMessage = useAuthStore((state) => state.statusMessage);
  const isError = useAuthStore((state) => state.isError);
  const shakeCount = useAuthStore((state) => state.shakeCount);

  const setEmail = useAuthStore((state) => state.setEmail);
  const setPassword = useAuthStore((state) => state.setPassword);
  const setRemember = useAuthStore((state) => state.setRemember);
  const submitLogin = useAuthStore((state) => state.submitLogin);
  const loginWithSocial = useAuthStore((state) => state.loginWithSocial);

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form || shakeCount === 0) return;

    form.classList.remove('shake');
    form.getBoundingClientRect();
    form.classList.add('shake');
  }, [shakeCount]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitLogin();
  };

  const messageClass = statusMessage
    ? isError
      ? 'message error'
      : 'message success'
    : 'message';

  return (
    <section className="auth-card">
      <h1>Вход в аккаунт</h1>
      <p className="subtitle">Введите логин и пароль для продолжения</p>

      {savedEmail && (
        <div id="saved-info" className="saved-info">
          Последний сохранённый логин: {savedEmail}
        </div>
      )}

      <form id="login-form" ref={formRef} onSubmit={handleSubmit} noValidate>
        <FormField
          id="email"
          label="Почта"
          type="email"
          value={email}
          placeholder="admin@example.com"
          onChange={setEmail}
        />

        <FormField
          id="password"
          label="Пароль"
          type="password"
          value={password}
          placeholder="Минимум 6 символов"
          onChange={setPassword}
        />

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="remember"
            name="remember"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          />
          <label htmlFor="remember">Сохранять сессию</label>
        </div>

        <div id="status-message" className={messageClass}>
          {statusMessage}
        </div>

        <button type="submit" className="btn-submit">
          Войти
        </button>
      </form>

      <div className="divider">или</div>

      <SocialButtons providers={SOCIAL_PROVIDERS} onSelect={loginWithSocial} />
    </section>
  );
}
