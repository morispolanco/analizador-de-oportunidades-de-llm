import React from 'react';
import Icon from '../../../components/AppIcon';

const PhaseProgress = ({ phases }) => {
  const getPhaseIcon = (phase) => {
    switch (phase) {
      case 'Descubrimiento de URLs':
        return 'Search';
      case 'Análisis de Páginas':
        return 'FileText';
      case 'Extracción de Contenido':
        return 'Download';
      case 'Reconocimiento de Patrones':
        return 'Zap';
      case 'Procesamiento LLM':
        return 'Brain';
      default:
        return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completado':
        return 'text-success';
      case 'En Progreso':
        return 'text-primary';
      case 'Pendiente':
        return 'text-muted-foreground';
      case 'Error':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const getProgressBarColor = (status) => {
    switch (status) {
      case 'Completado':
        return 'bg-success';
      case 'En Progreso':
        return 'bg-primary';
      case 'Error':
        return 'bg-destructive';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-subtle">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
        <Icon name="BarChart3" size={20} />
        <span>Progreso por Fases</span>
      </h3>
      <div className="space-y-4">
        {phases?.map((phase, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Icon 
                  name={getPhaseIcon(phase?.name)} 
                  size={18} 
                  className={getStatusColor(phase?.status)}
                />
                <span className="font-medium text-foreground">{phase?.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`text-sm font-medium ${getStatusColor(phase?.status)}`}>
                  {phase?.status}
                </span>
                <span className="text-sm text-muted-foreground">
                  {Math.round(phase?.progress)}%
                </span>
              </div>
            </div>
            
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${getProgressBarColor(phase?.status)}`}
                style={{ width: `${phase?.progress}%` }}
              />
            </div>
            
            {phase?.details && (
              <p className="text-xs text-muted-foreground pl-6">
                {phase?.details}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhaseProgress;