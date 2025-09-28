import { useState, useEffect } from 'react';

  const removeFloating = () => {
  document.querySelectorAll('[style="position: fixed"][style="bottom: 1rem"][style="right: 1rem"][style="z-index: 2147483647"]').forEach(el => el.remove());
};

// executa já no load
removeFloating();

// observa mudanças no DOM
const observer = new MutationObserver(removeFloating);
observer.observe(document.body, { childList: true, subtree: true });

import { Home } from './pages/Home/Home';
import { Login } from './pages/Login/Login';
import { Viewer } from './pages/Viewer/Viewer';
import { Upsell } from './pages/Upsell/Upsell';
import { Config } from './pages/Config/Config';
import { BottomMenu } from './components/BottomMenu/BottomMenu';
import { WhatsAppButton } from './components/WhatsAppButton/WhatsAppButton';
import { ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute';
import { useAuth } from './hooks/useAuth';
import { getCurrentRoute, extractModuleId } from './utils/router';
import './App.css';

function App() {
  const { isLoggedIn, login } = useAuth();
  const [currentRoute, setCurrentRoute] = useState(getCurrentRoute());

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(getCurrentRoute());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    // Public routes - no layout wrapper
    if (currentRoute === '/login') {
      return <Login onLogin={login} />;
    }

    // Home page - public when not logged in, protected layout when logged in
    if (currentRoute === '/home' || currentRoute === '/') {
      return <Home isLoggedIn={isLoggedIn} />;
    }

    // Protected routes
    if (currentRoute.startsWith('/viewer/')) {
      const moduleId = extractModuleId(currentRoute);
      if (moduleId) {
        return (
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Viewer moduleId={moduleId} />
          </ProtectedRoute>
        );
      }
    }

    if (currentRoute === '/upsell') {
      return (
        <ProtectedRoute isLoggedIn={isLoggedIn}>
          <Upsell />
        </ProtectedRoute>
      );
    }

    if (currentRoute === '/config') {
      return (
        <ProtectedRoute isLoggedIn={isLoggedIn}>
          <Config />
        </ProtectedRoute>
      );
    }

    // Default to home for unknown routes
    return <Home isLoggedIn={isLoggedIn} />;
  };

  // Show bottom menu and WhatsApp button only when logged in and not on login page
  const showLayoutElements = isLoggedIn && currentRoute !== '/login';
  return (
    <div className="app">
      <main className="main-content">
        {renderPage()}
      </main>
      {showLayoutElements && (
        <>
          <BottomMenu isLoggedIn={isLoggedIn} />
          <WhatsAppButton />
        </>
      )}
    </div>
  );
}

export default App;