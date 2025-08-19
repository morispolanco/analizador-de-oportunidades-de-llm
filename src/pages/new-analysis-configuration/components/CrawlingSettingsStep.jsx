import React from 'react';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const CrawlingSettingsStep = ({ configuration, onConfigurationChange }) => {
  const depthOptions = [
    { value: 1, label: '1 nivel - Solo página principal' },
    { value: 2, label: '2 niveles - Páginas principales + enlaces directos' },
    { value: 3, label: '3 niveles - Análisis estándar (recomendado)' },
    { value: 4, label: '4 niveles - Análisis profundo' },
    { value: 5, label: '5 niveles - Análisis exhaustivo' }
  ];

  const timeLimitOptions = [
    { value: 15, label: '15 minutos - Análisis rápido' },
    { value: 30, label: '30 minutos - Análisis estándar' },
    { value: 60, label: '1 hora - Análisis completo' },
    { value: 120, label: '2 horas - Análisis exhaustivo' },
    { value: 240, label: '4 horas - Análisis máximo' }
  ];

  const handleDepthChange = (value) => {
    onConfigurationChange({ crawlDepth: value });
  };

  const handleTimeLimitChange = (value) => {
    onConfigurationChange({ timeLimit: value });
  };

  const handleRobotsChange = (e) => {
    onConfigurationChange({ respectRobots: e?.target?.checked });
  };

  const handleJavaScriptChange = (e) => {
    onConfigurationChange({ enableJavaScript: e?.target?.checked });
  };

  const getEstimatedPages = (depth) => {
    const basePages = Math.pow(5, depth);
    return basePages > 1000 ? '1000+' : basePages?.toString();
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Settings" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Configuración de Rastreo</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Select
              label="Profundidad de Rastreo"
              description="Número de niveles de enlaces a seguir desde la página principal"
              options={depthOptions}
              value={configuration?.crawlDepth || 3}
              onChange={handleDepthChange}
            />

            <div className="bg-muted rounded-lg p-3">
              <div className="flex items-center space-x-2 text-sm">
                <Icon name="FileText" size={14} className="text-muted-foreground" />
                <span className="text-muted-foreground">Páginas estimadas:</span>
                <span className="font-medium text-foreground">
                  {getEstimatedPages(configuration?.crawlDepth || 3)}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Select
              label="Límite de Tiempo"
              description="Tiempo máximo para el proceso de rastreo completo"
              options={timeLimitOptions}
              value={configuration?.timeLimit || 30}
              onChange={handleTimeLimitChange}
            />

            <div className="bg-muted rounded-lg p-3">
              <div className="flex items-center space-x-2 text-sm">
                <Icon name="Clock" size={14} className="text-muted-foreground" />
                <span className="text-muted-foreground">Tiempo por página:</span>
                <span className="font-medium text-foreground">
                  ~{Math.round((configuration?.timeLimit || 30) / Math.pow(5, configuration?.crawlDepth || 3) * 60)} seg
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Shield" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Configuración de Cumplimiento</h3>
        </div>

        <div className="space-y-4">
          <Checkbox
            label="Respetar robots.txt"
            description="Seguir las directrices del archivo robots.txt del sitio web"
            checked={configuration?.respectRobots !== false}
            onChange={handleRobotsChange}
          />

          <Checkbox
            label="Habilitar Renderizado JavaScript"
            description="Ejecutar JavaScript para analizar contenido dinámico (aumenta el tiempo de análisis)"
            checked={configuration?.enableJavaScript || false}
            onChange={handleJavaScriptChange}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-success/10 border border-success/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
            <div className="text-sm text-success">
              <p className="font-medium mb-1">Configuración Recomendada</p>
              <ul className="space-y-1 text-success/80">
                <li>• Profundidad: 3 niveles</li>
                <li>• Tiempo: 30-60 minutos</li>
                <li>• Robots.txt: Habilitado</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
            <div className="text-sm text-warning">
              <p className="font-medium mb-1">Consideraciones</p>
              <ul className="space-y-1 text-warning/80">
                <li>• Mayor profundidad = más tiempo</li>
                <li>• JavaScript aumenta la precisión</li>
                <li>• Respeta los límites del servidor</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrawlingSettingsStep;