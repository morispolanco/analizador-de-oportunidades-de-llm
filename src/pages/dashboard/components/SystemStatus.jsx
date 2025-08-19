import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatus = ({ systemHealth }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'error':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'healthy':
        return 'Operativo';
      case 'warning':
        return 'Advertencia';
      case 'error':
        return 'Error';
      default:
        return 'Desconocido';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground">Estado del Sistema</h3>
      </div>
      <div className="p-6 space-y-4">
        {systemHealth?.map((service) => (
          <div key={service?.name} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Icon
                name={getStatusIcon(service?.status)}
                size={16}
                className={getStatusColor(service?.status)}
              />
              <div>
                <p className="text-sm font-medium text-foreground">{service?.name}</p>
                <p className="text-xs text-muted-foreground">{service?.description}</p>
              </div>
            </div>
            <div className="text-right">
              <span className={`text-xs font-medium ${getStatusColor(service?.status)}`}>
                {getStatusLabel(service?.status)}
              </span>
              {service?.responseTime && (
                <p className="text-xs text-muted-foreground">{service?.responseTime}ms</p>
              )}
            </div>
          </div>
        ))}
        
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Última actualización:</span>
            <span className="text-foreground font-medium">
              {new Date()?.toLocaleTimeString('es-ES', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemStatus;