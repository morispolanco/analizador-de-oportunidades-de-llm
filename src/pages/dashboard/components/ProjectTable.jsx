import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectTable = ({ projects, onSort, sortField, sortDirection }) => {
  const navigate = useNavigate();
  const [selectedProjects, setSelectedProjects] = useState([]);

  const handleSort = (field) => {
    onSort(field);
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedProjects(projects?.map(p => p?.id));
    } else {
      setSelectedProjects([]);
    }
  };

  const handleSelectProject = (projectId, checked) => {
    if (checked) {
      setSelectedProjects([...selectedProjects, projectId]);
    } else {
      setSelectedProjects(selectedProjects?.filter(id => id !== projectId));
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'completed': { color: 'bg-success text-success-foreground', label: 'Completado' },
      'in-progress': { color: 'bg-warning text-warning-foreground', label: 'En Progreso' },
      'failed': { color: 'bg-error text-error-foreground', label: 'Fallido' },
      'pending': { color: 'bg-muted text-muted-foreground', label: 'Pendiente' }
    };

    const config = statusConfig?.[status] || statusConfig?.['pending'];
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        {config?.label}
      </span>
    );
  };

  const getConfidenceColor = (score) => {
    if (score >= 0.8) return 'text-success';
    if (score >= 0.6) return 'text-warning';
    return 'text-error';
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return 'ArrowUpDown';
    return sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-subtle overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Proyectos de Análisis</h3>
          {selectedProjects?.length > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">
                {selectedProjects?.length} seleccionados
              </span>
              <Button variant="outline" size="sm" iconName="Download">
                Exportar
              </Button>
              <Button variant="destructive" size="sm" iconName="Trash2">
                Eliminar
              </Button>
            </div>
          )}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="w-12 px-6 py-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedProjects?.length === projects?.length}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                  className="rounded border-border"
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('url')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>URL del Sitio</span>
                  <Icon name={getSortIcon('url')} size={14} />
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Estado</span>
                  <Icon name={getSortIcon('status')} size={14} />
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('completedAt')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Fecha Completado</span>
                  <Icon name={getSortIcon('completedAt')} size={14} />
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('findingsCount')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Hallazgos</span>
                  <Icon name={getSortIcon('findingsCount')} size={14} />
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSort('confidenceScore')}
                  className="flex items-center space-x-1 hover:text-foreground transition-smooth"
                >
                  <span>Confianza</span>
                  <Icon name={getSortIcon('confidenceScore')} size={14} />
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border">
            {projects?.map((project) => (
              <tr
                key={project?.id}
                className="hover:bg-muted/50 transition-smooth cursor-pointer"
                onClick={() => navigate('/analysis-results', { state: { projectId: project?.id } })}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={selectedProjects?.includes(project?.id)}
                    onChange={(e) => {
                      e?.stopPropagation();
                      handleSelectProject(project?.id, e?.target?.checked);
                    }}
                    className="rounded border-border"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-muted rounded-md flex items-center justify-center mr-3">
                      <Icon name="Globe" size={16} className="text-muted-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{project?.url}</div>
                      <div className="text-sm text-muted-foreground">{project?.domain}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatusBadge(project?.status)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {project?.completedAt || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-foreground">{project?.findingsCount}</span>
                    {project?.findingsCount > 0 && (
                      <Icon name="AlertCircle" size={14} className="ml-1 text-warning" />
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className={`text-sm font-medium ${getConfidenceColor(project?.confidenceScore)}`}>
                      {(project?.confidenceScore * 100)?.toFixed(0)}%
                    </span>
                    <div className="w-16 bg-muted rounded-full h-2 ml-2">
                      <div
                        className={`h-2 rounded-full ${
                          project?.confidenceScore >= 0.8 ? 'bg-success' :
                          project?.confidenceScore >= 0.6 ? 'bg-warning' : 'bg-error'
                        }`}
                        style={{ width: `${project?.confidenceScore * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Eye"
                      onClick={(e) => {
                        e?.stopPropagation();
                        navigate('/analysis-results', { state: { projectId: project?.id } });
                      }}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Download"
                      onClick={(e) => e?.stopPropagation()}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="MoreHorizontal"
                      onClick={(e) => e?.stopPropagation()}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectTable;