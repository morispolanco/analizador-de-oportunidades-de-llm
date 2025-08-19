import React from 'react';

import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  filters, 
  onFilterChange, 
  onExportJSON, 
  onExportPDF, 
  onClearFilters 
}) => {
  const processTypes = [
    { id: 'forms', label: 'Formularios', count: 12 },
    { id: 'faqs', label: 'Preguntas Frecuentes', count: 8 },
    { id: 'content', label: 'Patrones de Contenido', count: 15 },
    { id: 'navigation', label: 'Navegación', count: 6 },
    { id: 'search', label: 'Búsqueda', count: 4 }
  ];

  const complexityLevels = [
    { id: 'low', label: 'Baja (1-3)', range: [1, 3] },
    { id: 'medium', label: 'Media (4-7)', range: [4, 7] },
    { id: 'high', label: 'Alta (8-10)', range: [8, 10] }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-subtle">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Filtros y Exportación</h3>
        <Button 
          variant="ghost" 
          size="sm" 
          iconName="RotateCcw"
          onClick={onClearFilters}
        >
          Limpiar
        </Button>
      </div>
      {/* Confidence Threshold */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-3">
          Umbral de Confianza: {filters?.confidenceThreshold}%
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={filters?.confidenceThreshold}
          onChange={(e) => onFilterChange('confidenceThreshold', parseInt(e?.target?.value))}
          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>0%</span>
          <span>50%</span>
          <span>100%</span>
        </div>
      </div>
      {/* Process Types */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-3">
          Tipos de Proceso
        </label>
        <div className="space-y-2">
          {processTypes?.map((type) => (
            <div key={type?.id} className="flex items-center justify-between">
              <Checkbox
                label={type?.label}
                checked={filters?.processTypes?.includes(type?.id)}
                onChange={(e) => {
                  const newTypes = e?.target?.checked
                    ? [...filters?.processTypes, type?.id]
                    : filters?.processTypes?.filter(t => t !== type?.id);
                  onFilterChange('processTypes', newTypes);
                }}
              />
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                {type?.count}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Implementation Complexity */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-foreground mb-3">
          Complejidad de Implementación
        </label>
        <div className="space-y-2">
          {complexityLevels?.map((level) => (
            <Checkbox
              key={level?.id}
              label={level?.label}
              checked={filters?.complexityLevels?.includes(level?.id)}
              onChange={(e) => {
                const newLevels = e?.target?.checked
                  ? [...filters?.complexityLevels, level?.id]
                  : filters?.complexityLevels?.filter(l => l !== level?.id);
                onFilterChange('complexityLevels', newLevels);
              }}
            />
          ))}
        </div>
      </div>
      {/* Export Options */}
      <div className="border-t border-border pt-6">
        <label className="block text-sm font-medium text-foreground mb-3">
          Exportar Resultados
        </label>
        <div className="space-y-2">
          <Button 
            variant="outline" 
            size="sm" 
            iconName="FileJson"
            onClick={onExportJSON}
            fullWidth
          >
            Exportar JSON
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            iconName="FileText"
            onClick={onExportPDF}
            fullWidth
          >
            Exportar PDF
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;