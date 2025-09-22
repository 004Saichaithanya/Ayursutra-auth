import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Login } from './login';

export function ProtectedRoute({ children, userType }) {
  const { currentUser, userProfile } = useAuth();

  // Show loading or login if not authenticated
  if (!currentUser) {
    return <Login />;
  }

  // Check if user type matches required type (if specified)
  if (userType && userProfile?.userType !== userType) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Access Denied
          </h2>
          <p className="text-gray-600">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    );
  }

  return children;
}