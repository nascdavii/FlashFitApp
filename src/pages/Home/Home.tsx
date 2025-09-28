import { modulesData } from '../../data/modules';
import { navigateToHash } from '../../utils/router';
import './Home.css';

interface HomeProps {
  isLoggedIn: boolean;
}

export const Home: React.FC<HomeProps> = ({ isLoggedIn }) => {
  const handleModuleAccess = (moduleId: string) => {
    if (isLoggedIn) {
      navigateToHash(`/viewer/${moduleId}`);
    } else {
      navigateToHash('/login');
    }
  };

  return (
    <div className="home-page">
      <div className="home-container">
        <header className="home-header">
          <h1 className="home-title">Flash Fit App</h1>
          <p className="home-subtitle">
            Receitas para transformar sua saúde e facilitar sua rotina
          </p>
        </header>
        
        <div className="modules-grid">
          {modulesData.map((module) => (
            <div key={module.id} className="module-card">
              <div className="module-cover">
                <img
                  src={module.coverUrl}
                  alt={module.title}
                  className="module-image"
                  loading="lazy"
                />
                <div className="module-overlay">
                  <button
                    className="access-button"
                    onClick={() => handleModuleAccess(module.id)}
                  >
                    {isLoggedIn ? 'ACESSAR CONTEÚDO' : 'FAZER LOGIN'}
                  </button>
                </div>
              </div>
              <div className="module-info">
                <h3 className="module-title">{module.title}</h3>
                <p className="module-subtitle">{module.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};