import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUserByUid } from '../services/firebaseService';

export function ProtectedRoute({ children, allowedRoles = [] }) {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    const checkAccess = async () => {
      if (!currentUser) {
        setHasAccess(false);
        setLoading(false);
        return;
      }

      try {
        const userData = await getUserByUid(currentUser.uid);
        
        if (!userData) {
          setHasAccess(false);
          setLoading(false);
          return;
        }

        // Check if user has required role
        if (allowedRoles.length > 0) {
          setHasAccess(allowedRoles.includes(userData.role));
        } else {
          // No specific roles required, just need to be authenticated
          setHasAccess(true);
        }
      } catch (error) {
        console.error('Error checking access:', error);
        setHasAccess(false);
      } finally {
        setLoading(false);
      }
    };

    checkAccess();
  }, [currentUser, allowedRoles]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (!hasAccess) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
