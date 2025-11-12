import { useState } from 'react';

interface LoginViewModelReturn {
  username: string;
  setUsername: (username: string) => void;
  password: string;
  setPassword: (password: string) => void;
  loading: boolean;
  error: string | null;
  login: () => Promise<boolean>;
}

const useLoginViewModel = (): LoginViewModelReturn => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (): Promise<boolean> => {
    setLoading(true);
    setError(null);
    // Simulação de login (mock)
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simula delay
    if (username === 'admin' && password === '123') {
      setLoading(false);
      return true; // Sucesso
    } else {
      setError('Credenciais inválidas. Tente novamente.');
      setLoading(false);
      return false; // Falha
    }
  };

  return {
    username,
    setUsername,
    password,
    setPassword,
    loading,
    error,
    login,
  };
};

export default useLoginViewModel;