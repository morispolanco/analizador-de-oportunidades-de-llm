import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ErrorLog = ({ errors, onRetry, onClearErrors }) => {
  const [expandedErrors, setExpandedErrors] = useState(new Set());

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedErrors);
    if (newExpanded?.has(id)) {
      newExpanded?.delete(id);
    } else {
      newExpanded?.add(id);
    }
    setExpandedErrors(newExpanded);
  };

  const getErrorIcon = (type) => {
    switch (type) {
      case 'network':
        return 'WifiOff';
      case 'timeout':
        return 'Clock';
      case 'forbidden':
        return 'Lock';
      case 'not_found':
        return 'FileX';
      case 'server_error':
        return 'Server';
      default:
        return 'AlertTriangle';
    }
  };

  const getErrorColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-destructive';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-muted-foreground';
      default:
        return 'text-destructive';
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (errors?.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border p-6 shadow-subtle">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="AlertTriangle" size={20} />
          <span>Registro de Errores</span>
        </h3>
        <div className="text-center py-8">
          <Icon name="CheckCircle" size={48} className="mx-auto mb-3 text-success opacity-50" />
          <p className="text-muted-foreground">No se han registrado errores</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="AlertTriangle" size={20} />
            <span>Registro de Errores</span>
            <span className="bg-destructive/10 text-destructive text-xs px-2 py-1 rounded-full">
              {errors?.length}
            </span>
          </h3>
          <Button
            variant="ghost"
            size="sm"
            iconName="Trash2"
            onClick={onClearErrors}
            disabled={errors?.length === 0}
          >
            Limpiar
          </Button>
        </div>
      </div>
      <div className="max-h-80 overflow-y-auto">
        <div className="divide-y divide-border">
          {errors?.map((error) => (
            <div key={error?.id} className="p-4">
              <div className="flex items-start space-x-3">
                <Icon 
                  name={getErrorIcon(error?.type)} 
                  size={16} 
                  className={`mt-1 ${getErrorColor(error?.severity)}`}
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-foreground">
                      {error?.url}
                    </p>
                    <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                      {formatTimestamp(error?.timestamp)}
                    </span>
                  </div>
                  
                  <p className={`text-sm ${getErrorColor(error?.severity)} mb-2`}>
                    {error?.message}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-xs text-muted-foreground">
                        Código: {error?.code}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        error?.severity === 'high' ? 'bg-destructive/10 text-destructive' :
                        error?.severity === 'medium'? 'bg-warning/10 text-warning' : 'bg-muted text-muted-foreground'
                      }`}>
                        {error?.severity === 'high' ? 'Alta' : 
                         error?.severity === 'medium' ? 'Media' : 'Baja'}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="xs"
                        iconName={expandedErrors?.has(error?.id) ? "ChevronUp" : "ChevronDown"}
                        onClick={() => toggleExpanded(error?.id)}
                      >
                        Detalles
                      </Button>
                      
                      {error?.retryable && (
                        <Button
                          variant="outline"
                          size="xs"
                          iconName="RotateCcw"
                          onClick={() => onRetry(error?.url)}
                        >
                          Reintentar
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  {expandedErrors?.has(error?.id) && error?.details && (
                    <div className="mt-3 p-3 bg-muted rounded-md">
                      <pre className="text-xs text-muted-foreground whitespace-pre-wrap">
                        {error?.details}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ErrorLog;