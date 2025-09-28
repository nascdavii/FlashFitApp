import { MessageCircle } from 'lucide-react';
import { getCurrentRoute } from '../../utils/router';
import './WhatsAppButton.css';

export const WhatsAppButton: React.FC = () => {
  const currentRoute = getCurrentRoute();
  
  // Hide on login page and when not logged in
  if (currentRoute === '/login') return null;

  const handleWhatsAppClick = () => {
    const url = 'https://wa.me/557193332822?text=Olá!%20Preciso%20de%20ajuda%20com%20o%20Kit%20Corpo%20Leve.';
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      className="whatsapp-button"
      onClick={handleWhatsAppClick}
      aria-label="Contato WhatsApp"
    >
      <MessageCircle size={28} />
    </button>
  );
};