import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsSummary = ({ metrics }) => {
  const metricItems = [
    {
      key: 'pagesCrawled',
      label: 'Páginas Analizadas',
      icon: 'FileText',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      key: 'formsDetected',
      label: 'Formularios Detectados',
      icon: 'FileInput',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      key: 'faqSections',
      label: 'Secciones FAQ',
      icon: 'HelpCircle',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      key: 'processCandidates',
      label: 'Candidatos de Proceso',
      icon: 'Target',
      color: 'text-success',
      bgColor: 'bg-success/10'
    }
  ];

  const formatNumber = (num) => {
    return new Intl.NumberFormat('es-ES')?.format(num);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-subtle">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
        <Icon name="BarChart" size={20} />
        <span>Resumen de Métricas</span>
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricItems?.map((item) => (
          <div key={item?.key} className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg ${item?.bgColor} flex items-center justify-center`}>
                <Icon name={item?.icon} size={20} className={item?.color} />
              </div>
              <div className="flex-1">
                <p className="text-2xl font-bold text-foreground">
                  {formatNumber(metrics?.[item?.key] || 0)}
                </p>
                <p className="text-sm text-muted-foreground">
                  {item?.label}
                </p>
              </div>
            </div>
            
            {/* Progress indicator for running totals */}
            {metrics?.isRunning && (
              <div className="w-full bg-muted rounded-full h-1">
                <div 
                  className={`h-1 rounded-full ${item?.color?.replace('text-', 'bg-')} transition-all duration-1000`}
                  style={{ 
                    width: `${Math.min(100, (metrics?.[item?.key] / (metrics?.target?.[item?.key] || 100)) * 100)}%` 
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Additional Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-sm text-muted-foreground">Tiempo Transcurrido</p>
            <p className="text-lg font-semibold text-foreground">
              {metrics?.elapsedTime || '00:00:00'}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Velocidad Promedio</p>
            <p className="text-lg font-semibold text-foreground">
              {metrics?.avgSpeed || '0'} pág/min
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">URLs en Cola</p>
            <p className="text-lg font-semibold text-foreground">
              {formatNumber(metrics?.queuedUrls || 0)}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Errores</p>
            <p className={`text-lg font-semibold ${metrics?.errors > 0 ? 'text-destructive' : 'text-success'}`}>
              {formatNumber(metrics?.errors || 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsSummary;