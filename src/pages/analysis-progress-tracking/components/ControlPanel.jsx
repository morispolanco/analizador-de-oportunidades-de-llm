import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ControlPanel = ({ 
  isRunning, 
  isPaused, 
  onPause, 
  onResume, 
  onStop, 
  crawlSpeed, 
  onSpeedChange,
  canControl = true 
}) => {
  const speedOptions = [
    { value: 'slow', label: 'Lento', description: '1-2 páginas/min' },
    { value: 'medium', label: 'Medio', description: '3-5 páginas/min' },
    { value: 'fast', label: 'Rápido', description: '6-10 páginas/min' }
  ];

  const getCurrentSpeedLabel = () => {
    const option = speedOptions?.find(opt => opt?.value === crawlSpeed);
    return option ? option?.label : 'Medio';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-subtle">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
        <Icon name="Settings" size={20} />
        <span>Panel de Control</span>
      </h3>
      <div className="space-y-4">
        {/* Control Buttons */}
        <div className="flex flex-wrap gap-3">
          {isPaused ? (
            <Button
              variant="default"
              iconName="Play"
              iconPosition="left"
              onClick={onResume}
              disabled={!canControl}
            >
              Reanudar
            </Button>
          ) : (
            <Button
              variant="outline"
              iconName="Pause"
              iconPosition="left"
              onClick={onPause}
              disabled={!canControl || !isRunning}
            >
              Pausar
            </Button>
          )}
          
          <Button
            variant="destructive"
            iconName="Square"
            iconPosition="left"
            onClick={onStop}
            disabled={!canControl || (!isRunning && !isPaused)}
          >
            Detener
          </Button>
        </div>

        {/* Speed Control */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Velocidad de Crawling
          </label>
          <div className="flex items-center space-x-3">
            <Icon name="Gauge" size={16} className="text-muted-foreground" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground">Lento</span>
                <span className="text-sm font-medium text-foreground">
                  {getCurrentSpeedLabel()}
                </span>
                <span className="text-sm text-muted-foreground">Rápido</span>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                step="1"
                value={speedOptions?.findIndex(opt => opt?.value === crawlSpeed)}
                onChange={(e) => {
                  const newSpeed = speedOptions?.[parseInt(e?.target?.value)]?.value;
                  onSpeedChange(newSpeed);
                }}
                disabled={!canControl}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            {speedOptions?.find(opt => opt?.value === crawlSpeed)?.description}
          </p>
        </div>

        {/* Status Indicators */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-success pulse-gentle' : 'bg-muted'}`} />
            <span className="text-sm text-muted-foreground">
              {isRunning ? 'Activo' : 'Inactivo'}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon 
              name="Wifi" 
              size={14} 
              className={isRunning ? 'text-success' : 'text-muted-foreground'} 
            />
            <span className="text-sm text-muted-foreground">
              {isRunning ? 'Conectado' : 'Desconectado'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;