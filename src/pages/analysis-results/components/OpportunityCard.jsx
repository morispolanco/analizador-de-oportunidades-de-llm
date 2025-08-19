import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OpportunityCard = ({ opportunity }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getConfidenceBadgeColor = (confidence) => {
    if (confidence >= 80) return 'bg-success text-success-foreground';
    if (confidence >= 60) return 'bg-warning text-warning-foreground';
    return 'bg-destructive text-destructive-foreground';
  };

  const getDifficultyIcon = (difficulty) => {
    if (difficulty <= 3) return 'Zap';
    if (difficulty <= 7) return 'Clock';
    return 'AlertTriangle';
  };

  const getDifficultyColor = (difficulty) => {
    if (difficulty <= 3) return 'text-success';
    if (difficulty <= 7) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle hover:shadow-elevated transition-smooth">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              {opportunity?.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              {opportunity?.description}
            </p>
          </div>
          <div className="flex items-center space-x-2 ml-4">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceBadgeColor(opportunity?.confidence)}`}>
              {opportunity?.confidence}%
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Globe" size={16} />
              <span>{opportunity?.affectedPages} páginas</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon 
                name={getDifficultyIcon(opportunity?.difficulty)} 
                size={16} 
                className={getDifficultyColor(opportunity?.difficulty)}
              />
              <span>Dificultad: {opportunity?.difficulty}/10</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Euro" size={16} />
              <span>€{opportunity?.estimatedCost?.toLocaleString()}</span>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Menos' : 'Más'} detalles
          </Button>
        </div>

        {isExpanded && (
          <div className="border-t border-border pt-4 space-y-4">
            {/* Technical Architecture */}
            <div>
              <h4 className="font-medium text-foreground mb-2 flex items-center">
                <Icon name="Cpu" size={16} className="mr-2" />
                Arquitectura Técnica Recomendada
              </h4>
              <div className="bg-muted rounded-lg p-3">
                <pre className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {opportunity?.technicalArchitecture}
                </pre>
              </div>
            </div>

            {/* Implementation Steps */}
            <div>
              <h4 className="font-medium text-foreground mb-2 flex items-center">
                <Icon name="List" size={16} className="mr-2" />
                Pasos de Implementación
              </h4>
              <ol className="space-y-2">
                {opportunity?.implementationSteps?.map((step, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-medium">
                      {index + 1}
                    </span>
                    <span className="text-sm text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Cost Breakdown */}
            <div>
              <h4 className="font-medium text-foreground mb-2 flex items-center">
                <Icon name="Calculator" size={16} className="mr-2" />
                Desglose de Costos
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-muted rounded-lg p-3 text-center">
                  <div className="text-lg font-semibold text-foreground">
                    €{opportunity?.costBreakdown?.development?.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">Desarrollo</div>
                </div>
                <div className="bg-muted rounded-lg p-3 text-center">
                  <div className="text-lg font-semibold text-foreground">
                    €{opportunity?.costBreakdown?.testing?.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">Pruebas</div>
                </div>
                <div className="bg-muted rounded-lg p-3 text-center">
                  <div className="text-lg font-semibold text-foreground">
                    €{opportunity?.costBreakdown?.deployment?.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">Despliegue</div>
                </div>
              </div>
            </div>

            {/* MVP Timeline */}
            <div>
              <h4 className="font-medium text-foreground mb-2 flex items-center">
                <Icon name="Calendar" size={16} className="mr-2" />
                Cronograma MVP
              </h4>
              <div className="bg-muted rounded-lg p-3">
                <div className="text-sm text-muted-foreground">
                  <strong>Duración estimada:</strong> {opportunity?.mvpTimeline?.duration}<br />
                  <strong>Hitos principales:</strong> {opportunity?.mvpTimeline?.milestones?.join(', ')}<br />
                  <strong>Recursos necesarios:</strong> {opportunity?.mvpTimeline?.resources}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OpportunityCard;