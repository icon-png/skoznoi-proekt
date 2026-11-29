export interface Credentials {
  email: string;
  password: string;
}

export type SocialProvider = 'VK' | 'Google';

export interface AuthResult {
  success: boolean;
  message: string;
}

export interface SessionStorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}
