import React from 'react';
import Icon from '../../../components/AppIcon';

const ResultsSummaryHeader = ({ totalOpportunities, averageConfidence, estimatedValue }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6 shadow-subtle">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-foreground">Resumen de Resultados</h2>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={16} />
          <span>Actualizado: 19 Ago 2024, 00:38</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
            <Icon name="Target" size={24} color="var(--color-primary)" />
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">{totalOpportunities}</div>
          <div className="text-sm text-muted-foreground">Oportunidades Identificadas</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-success/10 rounded-lg mx-auto mb-3">
            <Icon name="TrendingUp" size={24} color="var(--color-success)" />
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">{averageConfidence}%</div>
          <div className="text-sm text-muted-foreground">Confianza Promedio</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-warning/10 rounded-lg mx-auto mb-3">
            <Icon name="Euro" size={24} color="var(--color-warning)" />
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">€{estimatedValue?.toLocaleString()}</div>
          <div className="text-sm text-muted-foreground">Valor Estimado</div>
        </div>
      </div>
    </div>
  );
};

export default ResultsSummaryHeader;