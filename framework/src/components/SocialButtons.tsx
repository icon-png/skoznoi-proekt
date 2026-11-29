import type { SocialProvider } from '../types';

interface SocialButtonsProps {
  providers: SocialProvider[];
  onSelect: (provider: SocialProvider) => void;
}

export function SocialButtons({ providers, onSelect }: SocialButtonsProps) {
  return (
    <div className="social-buttons">
      {providers.map((provider) => (
        <button
          key={provider}
          type="button"
          className="btn-social"
          onClick={() => onSelect(provider)}
        >
          Войти через {provider}
        </button>
      ))}
    </div>
  );
}
