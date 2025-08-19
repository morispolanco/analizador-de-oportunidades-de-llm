import React from 'react';
import Icon from '../../../components/AppIcon';

const ConfigurationSummary = ({ configuration }) => {
  const {
    url,
    includeSubdomains,
    pathRestrictions,
    crawlDepth,
    timeLimit,
    respectRobots,
    enableJavaScript,
    confidenceThreshold,
    processTypes,
    geminiApiKey
  } = configuration;

  const summaryItems = [
    {
      label: 'URL Principal',
      value: url || 'No especificada',
      icon: 'Globe'
    },
    {
      label: 'Subdominios',
      value: includeSubdomains ? 'Incluidos' : 'Excluidos',
      icon: 'Network'
    },
    {
      label: 'Profundidad de Rastreo',
      value: `${crawlDepth} niveles`,
      icon: 'Layers'
    },
    {
      label: 'Límite de Tiempo',
      value: `${timeLimit} minutos`,
      icon: 'Clock'
    },
    {
      label: 'Umbral de Confianza',
      value: `${Math.round(confidenceThreshold * 100)}%`,
      icon: 'Target'
    },
    {
      label: 'Tipos de Proceso',
      value: `${processTypes?.filter(Boolean)?.length} seleccionados`,
      icon: 'CheckSquare'
    }
  ];

  const configurationScore = () => {
    let score = 0;
    if (url) score += 20;
    if (crawlDepth > 1) score += 15;
    if (timeLimit >= 30) score += 15;
    if (confidenceThreshold >= 0.7) score += 15;
    if (processTypes?.filter(Boolean)?.length >= 2) score += 15;
    if (geminiApiKey) score += 20;
    return score;
  };

  let score = configurationScore();
  const getScoreColor = () => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Resumen de Configuración</h3>
        <div className="flex items-center space-x-2">
          <div className={`text-sm font-medium ${getScoreColor()}`}>
            {score}% Completo
          </div>
          <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 ${
                score >= 80 ? 'bg-success' : score >= 60 ? 'bg-warning' : 'bg-destructive'
              }`}
              style={{ width: `${score}%` }}
            />
          </div>
        </div>
      </div>
      <div className="space-y-4">
        {summaryItems?.map((item, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
            <div className="flex items-center space-x-3">
              <Icon name={item?.icon} size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{item?.label}</span>
            </div>
            <span className="text-sm font-medium text-foreground">{item?.value}</span>
          </div>
        ))}
      </div>
      {pathRestrictions && pathRestrictions?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Filter" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Restricciones de Ruta</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {pathRestrictions?.map((path, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
              >
                {path}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="mt-6 p-4 bg-muted rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-accent mt-0.5" />
          <div className="text-sm text-muted-foreground">
            <p className="font-medium text-foreground mb-1">Estimación de Análisis</p>
            <p>Tiempo estimado: {Math.ceil(crawlDepth * timeLimit * 0.3)} minutos</p>
            <p>Páginas aproximadas: {Math.pow(5, crawlDepth)} páginas</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigurationSummary;