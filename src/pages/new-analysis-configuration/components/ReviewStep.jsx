import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReviewStep = ({ configuration, onStartAnalysis, isLoading }) => {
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

  const processTypeLabels = [
    'Detección de Formularios',
    'Análisis de FAQs',
    'Contenido Repetitivo',
    'Interacciones de Atención al Cliente'
  ];

  const selectedProcessTypes = processTypes?.map((selected, index) => 
    selected ? processTypeLabels?.[index] : null
  )?.filter(Boolean) || [];

  const estimatedTime = Math.ceil(crawlDepth * timeLimit * 0.3);
  const estimatedPages = Math.pow(5, crawlDepth);

  const configurationSections = [
    {
      title: 'Configuración de URL',
      icon: 'Globe',
      items: [
        { label: 'URL Principal', value: url || 'No especificada' },
        { label: 'Incluir Subdominios', value: includeSubdomains ? 'Sí' : 'No' },
        { 
          label: 'Restricciones de Ruta', 
          value: pathRestrictions?.length > 0 ? `${pathRestrictions?.length} rutas excluidas` : 'Ninguna' 
        }
      ]
    },
    {
      title: 'Configuración de Rastreo',
      icon: 'Settings',
      items: [
        { label: 'Profundidad de Rastreo', value: `${crawlDepth} niveles` },
        { label: 'Límite de Tiempo', value: `${timeLimit} minutos` },
        { label: 'Respetar robots.txt', value: respectRobots !== false ? 'Sí' : 'No' },
        { label: 'Renderizado JavaScript', value: enableJavaScript ? 'Habilitado' : 'Deshabilitado' }
      ]
    },
    {
      title: 'Parámetros de Análisis',
      icon: 'Brain',
      items: [
        { label: 'Umbral de Confianza', value: `${Math.round(confidenceThreshold * 100)}%` },
        { label: 'Tipos de Proceso', value: `${selectedProcessTypes?.length} seleccionados` },
        { label: 'Integración LLM', value: geminiApiKey ? 'Configurada' : 'No configurada' }
      ]
    }
  ];

  const getReadinessScore = () => {
    let score = 0;
    if (url) score += 25;
    if (crawlDepth >= 2) score += 15;
    if (timeLimit >= 30) score += 15;
    if (confidenceThreshold >= 0.6) score += 15;
    if (selectedProcessTypes?.length >= 2) score += 15;
    if (geminiApiKey) score += 15;
    return score;
  };

  const readinessScore = getReadinessScore();
  const isReadyToStart = readinessScore >= 70 && url;

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Icon name="CheckCircle" size={20} className="text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Revisión de Configuración</h3>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`text-sm font-medium ${
              readinessScore >= 80 ? 'text-success' : 
              readinessScore >= 60 ? 'text-warning' : 'text-destructive'
            }`}>
              {readinessScore}% Listo
            </span>
            <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${
                  readinessScore >= 80 ? 'bg-success' : 
                  readinessScore >= 60 ? 'bg-warning' : 'bg-destructive'
                }`}
                style={{ width: `${readinessScore}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {configurationSections?.map((section, index) => (
            <div key={index} className="space-y-4">
              <div className="flex items-center space-x-2">
                <Icon name={section?.icon} size={16} className="text-primary" />
                <h4 className="font-medium text-foreground">{section?.title}</h4>
              </div>
              <div className="space-y-3">
                {section?.items?.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex justify-between items-start">
                    <span className="text-sm text-muted-foreground">{item?.label}:</span>
                    <span className="text-sm font-medium text-foreground text-right ml-2">
                      {item?.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedProcessTypes?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="List" size={20} className="text-primary" />
            <h4 className="font-medium text-foreground">Tipos de Proceso Seleccionados</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedProcessTypes?.map((type, index) => (
              <span 
                key={index}
                className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-md border border-primary/20"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      )}
      {pathRestrictions && pathRestrictions?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="Filter" size={20} className="text-primary" />
            <h4 className="font-medium text-foreground">Rutas Excluidas</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {pathRestrictions?.map((path, index) => (
              <span 
                key={index}
                className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-md"
              >
                {path}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="BarChart3" size={20} className="text-accent" />
          <h4 className="font-medium text-accent">Estimaciones de Análisis</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{estimatedTime}min</div>
            <div className="text-accent/80">Tiempo Estimado</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{estimatedPages > 1000 ? '1000+' : estimatedPages}</div>
            <div className="text-accent/80">Páginas Aproximadas</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{selectedProcessTypes?.length}</div>
            <div className="text-accent/80">Tipos de Análisis</div>
          </div>
        </div>
      </div>
      <div className="flex justify-center">
        <Button
          variant={isReadyToStart ? "default" : "outline"}
          size="lg"
          onClick={onStartAnalysis}
          disabled={!isReadyToStart || isLoading}
          loading={isLoading}
          iconName={isReadyToStart ? "Play" : "AlertCircle"}
          className="px-8"
        >
          {isLoading ? 'Iniciando Análisis...' : 
           isReadyToStart ? 'Iniciar Análisis' : 'Configuración Incompleta'}
        </Button>
      </div>
      {!isReadyToStart && (
        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
            <div className="text-sm text-warning">
              <p className="font-medium mb-1">Configuración Requerida</p>
              <ul className="space-y-1 text-warning/80">
                {!url && <li>• Especifica una URL válida</li>}
                {readinessScore < 70 && <li>• Completa más configuraciones para mejorar la calidad del análisis</li>}
                {selectedProcessTypes?.length < 2 && <li>• Selecciona al menos 2 tipos de proceso</li>}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewStep;