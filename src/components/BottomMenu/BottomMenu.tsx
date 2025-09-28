import { Home, BookOpen, Settings } from 'lucide-react';
import { navigateToHash, getCurrentRoute } from '../../utils/router';
import './BottomMenu.css';

interface BottomMenuProps {
  isLoggedIn: boolean;
}

export const BottomMenu: React.FC<BottomMenuProps> = ({ isLoggedIn }) => {
  if (!isLoggedIn) return null;

  const currentRoute = getCurrentRoute();

  const menuItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/upsell', icon: BookOpen, label: 'Conteúdos' },
    { path: '/config', icon: Settings, label: 'Config' }
  ];

  return (
    <nav className="bottom-menu">
      {menuItems.map((item) => {
        const IconComponent = item.icon;
        const isActive = currentRoute === item.path;
        
        return (
          <button
            key={item.path}
            className={`bottom-menu-item ${isActive ? 'active' : ''}`}
            onClick={() => navigateToHash(item.path)}
          >
            <IconComponent size={24} />
            <span className="bottom-menu-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};