import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerUser } from '../api/authService';
import { RegisterSchema } from '../schemas/RegisterSchema'; 
import { useAuthStore } from '../store/authStore';

const InputField = ({ label, name, type = 'text', placeholder, register, error }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 text-right">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm text-left"
        {...register(name)} 
      />
      {error && <p className="mt-1 text-xs text-red-500 text-right">{error.message}</p>}
    </div>
);

const RegisterPage = () => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm({
    resolver: zodResolver(RegisterSchema), 
    shouldFocusError: true, 
  });
  
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      console.log("Registration successful! Redirecting to login.");
      navigate('/login'); 
    },
    onError: (error) => {
      setApiError(error.message || "An unexpected error occurred during registration.");
    },
  });

  const onSubmit = (data) => {
    setApiError(null);
    const { confirmPassword, ...registerData } = data; 
    registerMutation.mutate(registerData);
  };

  const isPending = registerMutation.isPending || isSubmitting;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-900">Create New Account</h2>
        
        {apiError && (
          <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg text-right">
            {apiError}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          
          <InputField 
            label="Full Name" 
            name="fullName" 
            placeholder="John Doe" 
            register={register}
            error={errors.fullName}
          />

          <InputField 
            label="Email" 
            name="email" 
            type="email"
            placeholder="example@test.com" 
            register={register}
            error={errors.email}
          />

          <InputField 
            label="Mobile Number" 
            name="mobile" 
            placeholder="0912xxxxxxx" 
            register={register}
            error={errors.mobile}
          />

          <InputField 
            label="Password" 
            name="password" 
            type="password"
            placeholder="Minimum 6 characters" 
            register={register}
            error={errors.password}
          />

          <InputField 
            label="Confirm Password" 
            name="confirmPassword" 
            type="password"
            placeholder="Repeat password" 
            register={register}
            error={errors.confirmPassword}
          />
          
          <button
            type="submit"
            disabled={isPending}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
          >
            {isPending ? 'Registering...' : 'Register'}
          </button>
        </form>

        <div className="text-sm text-center">
            Already have an account? <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;