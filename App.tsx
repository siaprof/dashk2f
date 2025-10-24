
import React from 'react';
import TradingChart from './components/TradingChart';
import RegistrationForm from './components/RegistrationForm';
import LoginForm from './components/LoginForm';

const App: React.FC = () => {
  return (
    <div className="bg-dark-primary min-h-screen text-white font-sans">
      <header className="bg-dark-secondary shadow-lg p-4">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-brand-green">
          App-Trader-K2F Dashboard
        </h1>
      </header>
      <main className="p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-3">
            <TradingChart />
          </div>
          <div className="lg:col-span-2">
            <RegistrationForm />
          </div>
          <div>
            <LoginForm />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 mt-8 text-gray-400 border-t border-gray-700">
        <p>&copy; {new Date().getFullYear()} App-Trader-K2F. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
