import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityFeed = ({ activities, isLive }) => {
  const [expandedItems, setExpandedItems] = useState(new Set());

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded?.has(id)) {
      newExpanded?.delete(id);
    } else {
      newExpanded?.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'url_discovered':
        return 'Link';
      case 'form_detected':
        return 'FileInput';
      case 'pattern_identified':
        return 'Target';
      case 'analysis_complete':
        return 'CheckCircle';
      case 'error':
        return 'AlertTriangle';
      default:
        return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'url_discovered':
        return 'text-accent';
      case 'form_detected':
        return 'text-primary';
      case 'pattern_identified':
        return 'text-warning';
      case 'analysis_complete':
        return 'text-success';
      case 'error':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Activity" size={20} />
            <span>Actividad en Tiempo Real</span>
            {isLive && (
              <div className="w-2 h-2 bg-success rounded-full pulse-gentle ml-2" />
            )}
          </h3>
          <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {activities?.length === 0 ? (
          <div className="p-6 text-center text-muted-foreground">
            <Icon name="Clock" size={32} className="mx-auto mb-2 opacity-50" />
            <p>Esperando actividad...</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {activities?.map((activity) => (
              <div key={activity?.id} className="p-4 hover:bg-muted/50 transition-smooth">
                <div className="flex items-start space-x-3">
                  <Icon 
                    name={getActivityIcon(activity?.type)} 
                    size={16} 
                    className={`mt-1 ${getActivityColor(activity?.type)}`}
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground truncate">
                        {activity?.title}
                      </p>
                      <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                        {formatTimestamp(activity?.timestamp)}
                      </span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mt-1">
                      {activity?.description}
                    </p>
                    
                    {activity?.confidence && (
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="text-xs text-muted-foreground">Confianza:</span>
                        <div className="flex-1 max-w-20 bg-muted rounded-full h-1">
                          <div 
                            className="bg-primary h-1 rounded-full"
                            style={{ width: `${activity?.confidence * 100}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-foreground">
                          {Math.round(activity?.confidence * 100)}%
                        </span>
                      </div>
                    )}
                    
                    {activity?.details && (
                      <div className="mt-2">
                        <Button
                          variant="ghost"
                          size="xs"
                          iconName={expandedItems?.has(activity?.id) ? "ChevronUp" : "ChevronDown"}
                          iconPosition="right"
                          onClick={() => toggleExpanded(activity?.id)}
                          className="text-xs"
                        >
                          {expandedItems?.has(activity?.id) ? 'Ocultar detalles' : 'Ver detalles'}
                        </Button>
                        
                        {expandedItems?.has(activity?.id) && (
                          <div className="mt-2 p-3 bg-muted rounded-md">
                            <pre className="text-xs text-muted-foreground whitespace-pre-wrap">
                              {activity?.details}
                            </pre>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;