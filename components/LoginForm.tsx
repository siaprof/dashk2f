
import React, { useState } from 'react';
import Card from './Card';
import { LoginIcon } from './icons/LoginIcon';

const LoginForm: React.FC = () => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    
    const credentials = {
        login: login,
        senha: password,
    };
    
    console.log('Credenciais para login:', credentials);

    // --- Início: Bloco de Integração com Backend ---
    // Este é um exemplo de como você faria a chamada para sua API de autenticação em Python.
    // Substitua 'https://sua-api.com/login' pelo seu endpoint real.
    try {
        /*
        const response = await fetch('https://sua-api.com/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Login ou senha inválidos.');
        }

        const result = await response.json(); // ex: { token: 'jwt.token.here' }
        console.log('Login bem-sucedido, token recebido:', result.token);
        */

        // Simulação de sucesso
        await new Promise(resolve => setTimeout(resolve, 1000));
        setFeedback({ message: 'Login efetuado com sucesso!', type: 'success' });
        setLogin('');
        setPassword('');

    } catch (error) {
        console.error('Erro no login:', error);
        // Simulação de erro
        const errorMessage = error instanceof Error ? error.message : 'Ocorreu um erro desconhecido.';
        setFeedback({ message: `Falha no login: ${errorMessage}`, type: 'error' });
    }
    // --- Fim: Bloco de Integração com Backend ---
  };


  return (
    <Card title="Login" icon={<LoginIcon />}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login" className="block text-sm font-medium text-gray-300">Login (E-mail)</label>
          <input
            type="email"
            id="login"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            required
            className="mt-1 block w-full bg-dark-card border-gray-600 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue sm:text-sm p-2"
          />
        </div>
        <div>
          <label htmlFor="password-login" className="block text-sm font-medium text-gray-300">Senha</label>
          <input
            type="password"
            id="password-login"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="mt-1 block w-full bg-dark-card border-gray-600 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue sm:text-sm p-2"
          />
        </div>
        <button type="submit" className="w-full bg-brand-green hover:bg-opacity-80 text-dark-primary font-bold py-2 px-4 rounded-md transition duration-300">
          Entrar
        </button>
        {feedback && (
          <div className={`mt-4 p-3 rounded-md text-center text-sm ${feedback.type === 'success' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
            {feedback.message}
          </div>
        )}
      </form>
    </Card>
  );
};

export default LoginForm;
