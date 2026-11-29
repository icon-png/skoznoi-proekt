import { create } from 'zustand';
import { authenticate, loadSessionEmail, saveSessionEmail } from '../auth';
import type { SocialProvider } from '../types';

interface AuthState {
  email: string;
  password: string;
  remember: boolean;
  savedEmail: string | null;
  statusMessage: string;
  isError: boolean;
  shakeCount: number;
  setEmail: (email: string) => void;
  setPassword: (password: string) => void;
  setRemember: (remember: boolean) => void;
  submitLogin: () => void;
  loginWithSocial: (provider: SocialProvider) => void;
  reset: () => void;
}

function getInitialState() {
  const { email, isPersistent } = loadSessionEmail(
    localStorage,
    sessionStorage
  );

  return {
    email: email ?? '',
    password: '',
    remember: isPersistent,
    savedEmail: email,
    statusMessage: '',
    isError: false,
    shakeCount: 0,
  };
}

export const useAuthStore = create<AuthState>((set, get) => ({
  ...getInitialState(),

  setEmail: (email) => set({ email }),
  setPassword: (password) => set({ password }),
  setRemember: (remember) => set({ remember }),

  submitLogin: () => {
    const { email, password, remember, shakeCount } = get();
    const trimmedEmail = email.trim();
    const result = authenticate({ email: trimmedEmail, password });

    if (result.success) {
      saveSessionEmail(trimmedEmail, remember, localStorage, sessionStorage);
      set({
        email: trimmedEmail,
        savedEmail: trimmedEmail,
        statusMessage: result.message,
        isError: false,
      });
    } else {
      set({
        statusMessage: result.message,
        isError: true,
        shakeCount: shakeCount + 1,
      });
    }
  },

  loginWithSocial: (provider) => {
    set({
      statusMessage: `Авторизация через ${provider} пока недоступна.`,
      isError: true,
    });
  },

  reset: () => set(getInitialState()),
}));
