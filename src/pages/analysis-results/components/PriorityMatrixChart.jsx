import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';


const PriorityMatrixChart = ({ data }) => {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-elevated">
          <p className="font-medium text-foreground mb-1">{data?.title}</p>
          <p className="text-sm text-muted-foreground">Confianza: {data?.confidence}%</p>
          <p className="text-sm text-muted-foreground">Complejidad: {data?.complexity}/10</p>
        </div>
      );
    }
    return null;
  };

  const getColorByPriority = (confidence, complexity) => {
    if (confidence >= 80 && complexity <= 4) return '#059669'; // High priority - green
    if (confidence >= 60 && complexity <= 7) return '#D97706'; // Medium priority - amber
    return '#DC2626'; // Low priority - red
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6 shadow-subtle">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Matriz de Prioridad</h3>
        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-success rounded-full"></div>
            <span className="text-muted-foreground">Alta Prioridad</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-muted-foreground">Media Prioridad</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-destructive rounded-full"></div>
            <span className="text-muted-foreground">Baja Prioridad</span>
          </div>
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              type="number" 
              dataKey="confidence" 
              name="Confianza" 
              unit="%" 
              domain={[0, 100]}
              stroke="var(--color-muted-foreground)"
            />
            <YAxis 
              type="number" 
              dataKey="complexity" 
              name="Complejidad" 
              domain={[0, 10]}
              stroke="var(--color-muted-foreground)"
            />
            <Tooltip content={<CustomTooltip />} />
            <Scatter data={data}>
              {data?.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={getColorByPriority(entry?.confidence, entry?.complexity)} 
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PriorityMatrixChart;