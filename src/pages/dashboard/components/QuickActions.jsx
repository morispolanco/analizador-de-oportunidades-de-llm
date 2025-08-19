import React from 'react';
import { useNavigate } from 'react-router-dom';

import Icon from '../../../components/AppIcon';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: 'Nuevo Análisis',
      description: 'Iniciar análisis de un nuevo sitio web',
      icon: 'Plus',
      color: 'primary',
      path: '/new-analysis-configuration'
    },
    {
      title: 'Ver Progreso',
      description: 'Monitorear análisis en curso',
      icon: 'Activity',
      color: 'accent',
      path: '/analysis-progress-tracking'
    },
    {
      title: 'Exportar Datos',
      description: 'Descargar reportes existentes',
      icon: 'Download',
      color: 'secondary',
      action: 'export'
    }
  ];

  const handleAction = (action) => {
    if (action?.path) {
      navigate(action?.path);
    } else if (action?.action === 'export') {
      // Handle export functionality
      console.log('Exporting data...');
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Acciones Rápidas</h3>
      </div>
      <div className="p-6 space-y-4">
        {actions?.map((action, index) => (
          <div
            key={index}
            className="flex items-center p-4 rounded-lg border border-border hover:bg-muted/50 transition-smooth cursor-pointer"
            onClick={() => handleAction(action)}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${
              action?.color === 'primary' ? 'bg-primary text-primary-foreground' :
              action?.color === 'accent' ? 'bg-accent text-accent-foreground' :
              'bg-secondary text-secondary-foreground'
            }`}>
              <Icon name={action?.icon} size={20} />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium text-foreground">{action?.title}</h4>
              <p className="text-xs text-muted-foreground">{action?.description}</p>
            </div>
            <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;