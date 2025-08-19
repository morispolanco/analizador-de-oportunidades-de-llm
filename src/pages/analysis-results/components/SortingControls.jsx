import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const SortingControls = ({ sortBy, sortOrder, onSortChange, resultsCount }) => {
  const sortOptions = [
    { value: 'confidence', label: 'Confianza' },
    { value: 'priority', label: 'Prioridad' },
    { value: 'cost', label: 'Costo de Implementación' },
    { value: 'difficulty', label: 'Dificultad' },
    { value: 'affectedPages', label: 'Páginas Afectadas' }
  ];

  const handleSortByChange = (value) => {
    onSortChange(value, sortOrder);
  };

  const handleSortOrderToggle = () => {
    onSortChange(sortBy, sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Mostrando {resultsCount} oportunidades
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Ordenar por:</span>
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={handleSortByChange}
            className="w-48"
          />
        </div>
        
        <Button
          variant="outline"
          size="sm"
          iconName={sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown'}
          onClick={handleSortOrderToggle}
          className="flex-shrink-0"
        >
          {sortOrder === 'asc' ? 'Ascendente' : 'Descendente'}
        </Button>
      </div>
    </div>
  );
};

export default SortingControls;