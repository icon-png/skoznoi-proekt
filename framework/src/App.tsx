import { LoginForm } from './components/LoginForm';

export function App() {
  return (
    <>
      <header>
        <div className="header-inner">
          <span className="logo">Ромбоикосододекаэдр</span>
        </div>
      </header>

      <main>
        <LoginForm />
      </main>

      <footer>
        <p>&copy; 2026 Ромбоикосододекаэдр. Все права защищены. Связь: tg - @ic0n_png.</p>
      </footer>
    </>
  );
}

export default App;
