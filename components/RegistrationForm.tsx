
import React, { useState } from 'react';
import Card from './Card';
import { UserPlusIcon } from './icons/UserPlusIcon';

const RegistrationForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const formData = {
      nome: name,
      celular: phone,
      email: email,
      senha: password,
    };

    console.log('Dados do formulário para envio:', formData);

    // --- Início: Bloco de Integração com Backend ---
    // O código abaixo é um exemplo de como você faria a chamada para sua API Python.
    // Você precisará substituir 'https://sua-api.com/registrar' pelo endpoint real.
    try {
      /*
      const response = await fetch('https://sua-api.com/registrar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        // Se a resposta da API não for bem-sucedida (ex: erro 400, 500)
        const errorData = await response.json();
        throw new Error(errorData.message || 'Falha ao registrar.');
      }

      const result = await response.json();
      console.log('Resposta do servidor:', result);
      */

      // Simulação de sucesso para fins de demonstração
      await new Promise(resolve => setTimeout(resolve, 1000));
      setFeedback({ message: 'Cadastro realizado com sucesso!', type: 'success' });
      setName('');
      setPhone('');
      setEmail('');
      setPassword('');

    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      // Simulação de erro
      const errorMessage = error instanceof Error ? error.message : 'Ocorreu um erro desconhecido.';
      setFeedback({ message: `Erro no cadastro: ${errorMessage}`, type: 'error' });
    }
    // --- Fim: Bloco de Integração com Backend ---
  };

  return (
    <Card title="Criar Conta" icon={<UserPlusIcon />}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300">Nome</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-1 block w-full bg-dark-card border-gray-600 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue sm:text-sm p-2"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-300">Número do Celular</label>
          <input
            type="tel"
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="mt-1 block w-full bg-dark-card border-gray-600 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue sm:text-sm p-2"
          />
        </div>
        <div>
          <label htmlFor="email-reg" className="block text-sm font-medium text-gray-300">E-mail</label>
          <input
            type="email"
            id="email-reg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-1 block w-full bg-dark-card border-gray-600 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue sm:text-sm p-2"
          />
        </div>
        <div>
          <label htmlFor="password-reg" className="block text-sm font-medium text-gray-300">Senha</label>
          <input
            type="password"
            id="password-reg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="mt-1 block w-full bg-dark-card border-gray-600 rounded-md shadow-sm focus:ring-brand-blue focus:border-brand-blue sm:text-sm p-2"
          />
        </div>
        <button type="submit" className="w-full bg-brand-blue hover:bg-opacity-80 text-white font-bold py-2 px-4 rounded-md transition duration-300">
          Registrar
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

export default RegistrationForm;
