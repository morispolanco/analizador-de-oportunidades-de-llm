import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressHeader = ({ overallProgress, estimatedTime, currentStatus, isActive }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Analizando':
        return 'text-primary';
      case 'Pausado':
        return 'text-warning';
      case 'Completado':
        return 'text-success';
      case 'Error':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Analizando':
        return 'Activity';
      case 'Pausado':
        return 'Pause';
      case 'Completado':
        return 'CheckCircle';
      case 'Error':
        return 'AlertCircle';
      default:
        return 'Clock';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-subtle">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Progress Circle and Status */}
        <div className="flex items-center space-x-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full border-4 border-muted flex items-center justify-center relative">
              <div 
                className="absolute inset-0 rounded-full border-4 border-primary transition-all duration-500"
                style={{
                  background: `conic-gradient(var(--color-primary) ${overallProgress * 3.6}deg, transparent 0deg)`
                }}
              />
              <span className="text-lg font-semibold text-foreground z-10 bg-card px-2 rounded">
                {Math.round(overallProgress)}%
              </span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Icon 
                name={getStatusIcon(currentStatus)} 
                size={20} 
                className={`${getStatusColor(currentStatus)} ${isActive ? 'animate-pulse' : ''}`}
              />
              <span className={`text-lg font-medium ${getStatusColor(currentStatus)}`}>
                {currentStatus}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Tiempo estimado restante: {estimatedTime}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex-1 lg:max-w-md">
          <div className="w-full bg-muted rounded-full h-3">
            <div 
              className="bg-primary h-3 rounded-full transition-all duration-500 relative overflow-hidden"
              style={{ width: `${overallProgress}%` }}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer" />
              )}
            </div>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>0%</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressHeader;