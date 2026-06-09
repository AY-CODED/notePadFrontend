import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthForm from '../components/AuthForm';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (email, password) => {
    const result = await register(email, password);
    if (result.success) {
      navigate('/login', { state: { message: 'Registration successful! Please login.' } });
    }
    return result;
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <AuthForm type="register" onSubmit={handleRegister} />
    </div>
  );
};

export default RegisterPage;
