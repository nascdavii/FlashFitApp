import { ArrowLeft } from 'lucide-react';
import { modulesData } from '../../data/modules';
import { navigateToHash } from '../../utils/router';
import './Viewer.css';

interface ViewerProps {
  moduleId: string;
}

export const Viewer: React.FC<ViewerProps> = ({ moduleId }) => {
  const module = modulesData.find(m => m.id === moduleId);

  if (!module) {
    return (
      <div className="viewer-page">
        <div className="viewer-container">
          <div className="error-state">
            <h2>Módulo não encontrado</h2>
            <p>O conteúdo solicitado não foi encontrado.</p>
            <button 
              onClick={() => navigateToHash('/home')}
              className="back-button"
            >
              <ArrowLeft size={20} />
              Voltar para Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="viewer-page">
      <div className="viewer-container">
        <header className="viewer-header">
          <button 
            onClick={() => navigateToHash('/home')}
            className="back-button"
          >
            <ArrowLeft size={20} />
            Voltar
          </button>
          <div className="module-header-info">
            <h1 className="viewer-title">{module.title}</h1>
            <p className="viewer-subtitle">{module.subtitle}</p>
          </div>
        </header>

        <div className="pdf-container">
          <iframe
            src={module.pdfEmbedUrl}
            className="pdf-iframe"
            title={`Conteúdo: ${module.title}`}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};