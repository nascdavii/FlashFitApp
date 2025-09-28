import { useEffect } from 'react';
import { navigateToHash } from '../../utils/router';

interface ProtectedRouteProps {
  isLoggedIn: boolean;
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ isLoggedIn, children }) => {
  useEffect(() => {
    if (!isLoggedIn) {
      navigateToHash('/login');
    }
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return null;
  }

  return <>{children}</>;
};