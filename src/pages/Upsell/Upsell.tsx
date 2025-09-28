import { Sparkles } from 'lucide-react';
import './Upsell.css';

export const Upsell: React.FC = () => {
  return (
    <div className="upsell-page">
      <div className="upsell-container">
        <div className="upsell-content">
          <div className="upsell-icon">
            <Sparkles size={48} />
          </div>
          <h1 className="upsell-title">Novidades Exclusivas!</h1>
          <p className="upsell-text">
            Estamos preparando conteúdos incríveis e promoções especiais para você 
            acelerar ainda mais seus resultados. Fique de olho, em breve teremos 
            mais por aqui!
          </p>
          <div className="coming-soon-badge">
            Em breve
          </div>
        </div>
      </div>
    </div>
  );
};