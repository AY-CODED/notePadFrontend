import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthForm from '../components/AuthForm';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (email, password) => {
    try {
      const result = await login(email, password);
      if (result && result.success) {
        navigate('/dashboard');
      } else {
        alert(result?.message || 'Login failed');
      }
      return result;
    } catch (err) {
      console.error('Login error:', err);
      return { success: false, message: 'Server error' };
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <AuthForm type="login" onSubmit={handleLogin} />
    </div>
  );
};

export default LoginPage;