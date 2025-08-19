import React from 'react';
import Input from '../../../components/ui/Input';
import { Checkbox, CheckboxGroup } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const AnalysisParametersStep = ({ configuration, onConfigurationChange }) => {
  const handleConfidenceChange = (e) => {
    const value = parseFloat(e?.target?.value);
    onConfigurationChange({ confidenceThreshold: value });
  };

  const handleProcessTypeChange = (index, checked) => {
    const newProcessTypes = [...(configuration?.processTypes || [false, false, false, false])];
    newProcessTypes[index] = checked;
    onConfigurationChange({ processTypes: newProcessTypes });
  };

  const handleApiKeyChange = (e) => {
    onConfigurationChange({ geminiApiKey: e?.target?.value });
  };

  const processTypeOptions = [
    {
      id: 'forms',
      label: 'Detección de Formularios',
      description: 'Identificar formularios con más de 3 campos para automatización',
      icon: 'FileText'
    },
    {
      id: 'faqs',
      label: 'Análisis de FAQs',
      description: 'Detectar secciones de preguntas frecuentes para chatbots',
      icon: 'HelpCircle'
    },
    {
      id: 'repetitive',
      label: 'Contenido Repetitivo',
      description: 'Identificar patrones de contenido que se pueden automatizar',
      icon: 'Copy'
    },
    {
      id: 'customer-service',
      label: 'Interacciones de Atención al Cliente',
      description: 'Analizar procesos de soporte y atención al cliente',
      icon: 'MessageCircle'
    }
  ];

  const getConfidenceLabel = (value) => {
    if (value >= 0.8) return 'Muy Alta';
    if (value >= 0.6) return 'Alta';
    if (value >= 0.4) return 'Media';
    if (value >= 0.2) return 'Baja';
    return 'Muy Baja';
  };

  const confidenceValue = configuration?.confidenceThreshold || 0.7;

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Target" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Umbral de Confianza</h3>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Nivel de Confianza Mínimo: {Math.round(confidenceValue * 100)}% ({getConfidenceLabel(confidenceValue)})
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={confidenceValue}
              onChange={handleConfidenceChange}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0% (Muy Baja)</span>
              <span>50% (Media)</span>
              <span>100% (Muy Alta)</span>
            </div>
          </div>

          <div className="bg-muted rounded-lg p-3">
            <p className="text-sm text-muted-foreground">
              Solo se mostrarán oportunidades de automatización con una confianza igual o superior al {Math.round(confidenceValue * 100)}%
            </p>
          </div>
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="CheckSquare" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Tipos de Proceso a Detectar</h3>
        </div>

        <CheckboxGroup label="Selecciona los tipos de procesos que deseas analizar:">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {processTypeOptions?.map((option, index) => (
              <div key={option?.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                <Checkbox
                  label={
                    <div className="flex items-start space-x-3">
                      <Icon name={option?.icon} size={16} className="text-primary mt-0.5" />
                      <div>
                        <div className="font-medium text-foreground">{option?.label}</div>
                        <div className="text-sm text-muted-foreground mt-1">{option?.description}</div>
                      </div>
                    </div>
                  }
                  checked={configuration?.processTypes?.[index] || false}
                  onChange={(e) => handleProcessTypeChange(index, e?.target?.checked)}
                />
              </div>
            ))}
          </div>
        </CheckboxGroup>
      </div>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Brain" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Integración LLM</h3>
        </div>

        <div className="space-y-4">
          <Input
            label="Clave API de Google Gemini"
            type="password"
            placeholder="Introduce tu clave API de Gemini"
            value={configuration?.geminiApiKey || ''}
            onChange={handleApiKeyChange}
            description="Necesaria para generar propuestas de implementación técnica detalladas"
          />

          <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="Key" size={16} className="text-accent mt-0.5" />
              <div className="text-sm text-accent">
                <p className="font-medium mb-1">Configuración de API</p>
                <ul className="space-y-1 text-accent/80">
                  <li>• Obtén tu clave API en Google AI Studio</li>
                  <li>• La clave se almacena de forma segura y encriptada</li>
                  <li>• Sin API key, solo se generarán análisis básicos</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="AlertCircle" size={16} className="text-warning mt-0.5" />
          <div className="text-sm text-warning">
            <p className="font-medium mb-1">Recomendaciones de Configuración</p>
            <ul className="space-y-1 text-warning/80">
              <li>• Umbral 70-80% para resultados equilibrados</li>
              <li>• Selecciona al menos 2 tipos de proceso</li>
              <li>• La API key mejora significativamente la calidad del análisis</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisParametersStep;