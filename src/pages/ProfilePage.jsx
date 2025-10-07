import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const ProfilePage = () => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);


  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center text-center">Loading user data...</div>;
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-xl">
        <h2 className="text-3xl font-extrabold text-center text-gray-900">
          User Profile
        </h2>

        <div className="space-y-4 border-t pt-4">
          <InfoRow label="Full Name" value={user.fullName || "N/A"} />
          <InfoRow label="Email" value={user.email || "N/A"} />
          <InfoRow label="Mobile" value={user.mobile || "N/A"} />
          <InfoRow label="User ID" value={user.id} />
        </div>

        <button
          onClick={logout} 
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

const InfoRow = ({ label, value }) => (
    <div className="flex justify-between p-2 bg-gray-50 rounded-lg">
        <span className="text-sm font-medium text-gray-500">{label}:</span>
        <span className="text-sm font-semibold text-gray-900">{value}</span>
    </div>
);

export default ProfilePage;
