
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginUser } from '../api/authService';
import { useAuthStore } from '../store/authStore';


const LoginSchema = z.object({
  email: z.string().min(1, { message: "Email is required." }).email({ message: "Invalid email format." }),
  password: z.string().min(1, { message: "Password is required." }),
});

const LoginPage = () => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm({
    resolver: zodResolver(LoginSchema),
  });
  
  const navigate = useNavigate();
  const login = useAuthStore(state => state.login);
  const [apiError, setApiError] = useState(null);

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      
      login(data.user, data.token);
     
      navigate('/', { replace: true });
    },
    onError: (error) => {
      
      setApiError(error.message || "An unexpected error occurred during login.");
    },
  });

  const onSubmit = (data) => {
    setApiError(null); 
    loginMutation.mutate(data);
  };

  const isPending = loginMutation.isPending || isSubmitting;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center text-gray-900">Sign In to Product Manager</h2>
        
        {apiError && (
          <div className="p-3 text-sm text-red-700 bg-red-100 rounded-lg text-right">
            {apiError}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 text-right">Email</label>
            <input
              type="email"
              placeholder="example@test.com"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-left"
              {...register('email')} 
            />
            {errors.email && <p className="mt-1 text-xs text-red-500 text-right">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 text-right">Password</label>
            <input
              type="password"
              placeholder="******"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-left"
              {...register('password')} 
            />
            {errors.password && <p className="mt-1 text-xs text-red-500 text-right">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {isPending ? 'Logging In...' : 'Login'}
          </button>
        </form>

        <div className="text-sm text-center">
            Don't have an account? <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500">Register</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;