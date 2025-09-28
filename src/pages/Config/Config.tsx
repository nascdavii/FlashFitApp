import { User, Calendar, Trophy } from 'lucide-react';
import { generateProgressDays } from '../../utils/router';
import './Config.css';

export const Config: React.FC = () => {
  const progressDays = generateProgressDays();
  
  const userData = {
    name: 'Aluno(a) da Patrícia',
    access: 'Vitalício',
    progressDays
  };

  return (
    <div className="config-page">
      <div className="config-container">
        <header className="config-header">
          <h1 className="config-title">Meu Perfil</h1>
          <p className="config-subtitle">Suas informações e progresso</p>
        </header>

        <div className="profile-card">
          <div className="profile-avatar">
            <User size={40} />
          </div>
          
          <div className="profile-info">
            <div className="info-item">
              <div className="info-icon">
                <User size={20} />
              </div>
              <div className="info-content">
                <span className="info-label">Nome</span>
                <span className="info-value">{userData.name}</span>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <Calendar size={20} />
              </div>
              <div className="info-content">
                <span className="info-label">Acesso</span>
                <span className="info-value access-badge">{userData.access}</span>
              </div>
            </div>

            <div className="info-item progress-item">
              <div className="info-icon">
                <Trophy size={20} />
              </div>
              <div className="info-content">
                <span className="info-label">Progresso</span>
                <span className="info-value progress-text">
                  Você está focada há {userData.progressDays} dias! 🎉
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{userData.progressDays}</div>
            <div className="stat-label">Dias de foco</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">5</div>
            <div className="stat-label">Módulos disponíveis</div>
          </div>
        </div>
      </div>
    </div>
  );
};