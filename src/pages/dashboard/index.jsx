import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MetricsCard from './components/MetricsCard';
import ProjectTable from './components/ProjectTable';
import ActivityFeed from './components/ActivityFeed';
import QuickActions from './components/QuickActions';
import SystemStatus from './components/SystemStatus';
import SearchBar from './components/SearchBar';
import Button from '../../components/ui/Button';
import { generateProjectInsights, generateSystemHealthRecommendations } from '../../services/geminiServices';

const Dashboard = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [sortField, setSortField] = useState('completedAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [aiInsights, setAiInsights] = useState(null);
  const [systemRecommendations, setSystemRecommendations] = useState(null);
  const [isLoadingInsights, setIsLoadingInsights] = useState(false);

  // Mock data
  const mockProjects = [
    {
      id: 1,
      url: 'https://tienda-electronica.es',
      domain: 'tienda-electronica.es',
      status: 'completed',
      completedAt: '18/08/2025',
      findingsCount: 12,
      confidenceScore: 0.89
    },
    {
      id: 2,
      url: 'https://consultoria-legal.com',
      domain: 'consultoria-legal.com',
      status: 'in-progress',
      completedAt: null,
      findingsCount: 0,
      confidenceScore: 0.0
    },
    {
      id: 3,
      url: 'https://restaurante-madrid.es',
      domain: 'restaurante-madrid.es',
      status: 'completed',
      completedAt: '17/08/2025',
      findingsCount: 8,
      confidenceScore: 0.76
    },
    {
      id: 4,
      url: 'https://inmobiliaria-barcelona.com',
      domain: 'inmobiliaria-barcelona.com',
      status: 'failed',
      completedAt: '16/08/2025',
      findingsCount: 0,
      confidenceScore: 0.0
    },
    {
      id: 5,
      url: 'https://clinica-dental.es',
      domain: 'clinica-dental.es',
      status: 'completed',
      completedAt: '15/08/2025',
      findingsCount: 15,
      confidenceScore: 0.92
    },
    {
      id: 6,
      url: 'https://agencia-viajes.com',
      domain: 'agencia-viajes.com',
      status: 'pending',
      completedAt: null,
      findingsCount: 0,
      confidenceScore: 0.0
    }
  ];

  const mockActivities = [
    {
      id: 1,
      type: 'analysis_completed',
      message: 'Análisis completado para tienda-electronica.es con 12 hallazgos',
      timestamp: new Date(Date.now() - 300000) // 5 minutes ago
    },
    {
      id: 2,
      type: 'analysis_started',
      message: 'Iniciado análisis para consultoria-legal.com',
      timestamp: new Date(Date.now() - 900000) // 15 minutes ago
    },
    {
      id: 3,
      type: 'export_generated',
      message: 'Reporte exportado para restaurante-madrid.es',
      timestamp: new Date(Date.now() - 1800000) // 30 minutes ago
    },
    {
      id: 4,
      type: 'analysis_failed',
      message: 'Error en análisis de inmobiliaria-barcelona.com',
      timestamp: new Date(Date.now() - 3600000) // 1 hour ago
    },
    {
      id: 5,
      type: 'user_login',
      message: 'Sesión iniciada desde Madrid, España',
      timestamp: new Date(Date.now() - 7200000) // 2 hours ago
    }
  ];

  const mockSystemHealth = [
    {
      name: 'API de Análisis',
      description: 'Servicio principal de análisis',
      status: 'healthy',
      responseTime: 245
    },
    {
      name: 'Base de Datos',
      description: 'Almacenamiento de proyectos',
      status: 'healthy',
      responseTime: 12
    },
    {
      name: 'Servicio LLM',
      description: 'Integración con Google Gemini',
      status: 'warning',
      responseTime: 1200
    },
    {
      name: 'Sistema de Crawling',
      description: 'Motor de rastreo web',
      status: 'healthy',
      responseTime: 89
    }
  ];

  // Calculate metrics
  const totalProjects = mockProjects?.length;
  const activeCrawls = mockProjects?.filter(p => p?.status === 'in-progress')?.length;
  const completedAnalyses = mockProjects?.filter(p => p?.status === 'completed')?.length;
  const avgConfidenceScore = mockProjects?.filter(p => p?.status === 'completed')?.reduce((acc, p) => acc + p?.confidenceScore, 0) / completedAnalyses || 0;

  // Generate AI insights using Gemini
  const generateInsights = async () => {
    if (isLoadingInsights || !import.meta.env?.VITE_GEMINI_API_KEY) return;
    
    setIsLoadingInsights(true);
    try {
      const insights = await generateProjectInsights(mockProjects);
      setAiInsights(insights);
      
      const recommendations = await generateSystemHealthRecommendations(mockSystemHealth);
      setSystemRecommendations(recommendations);
    } catch (error) {
      console.error('Error generating AI insights:', error);
    } finally {
      setIsLoadingInsights(false);
    }
  };

  useEffect(() => {
    setProjects(mockProjects);
    setFilteredProjects(mockProjects);
    
    // Generate AI insights on component mount if API key is available
    if (import.meta.env?.VITE_GEMINI_API_KEY && import.meta.env?.VITE_GEMINI_API_KEY !== 'your-vite-gemini-api-key') {
      generateInsights();
    }
  }, []);

  const handleSort = (field) => {
    const direction = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortField(field);
    setSortDirection(direction);

    const sorted = [...filteredProjects]?.sort((a, b) => {
      let aValue = a?.[field];
      let bValue = b?.[field];

      if (field === 'completedAt') {
        aValue = aValue ? new Date(aValue.split('/').reverse().join('-')) : new Date(0);
        bValue = bValue ? new Date(bValue.split('/').reverse().join('-')) : new Date(0);
      }

      if (aValue < bValue) return direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredProjects(sorted);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    applyFilters(term, filters);
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    applyFilters(searchTerm, newFilters);
  };

  const applyFilters = (term, filterOptions) => {
    let filtered = [...mockProjects];

    // Apply search term
    if (term) {
      filtered = filtered?.filter(project =>
        project?.url?.toLowerCase()?.includes(term?.toLowerCase()) ||
        project?.domain?.toLowerCase()?.includes(term?.toLowerCase())
      );
    }

    // Apply status filter
    if (filterOptions?.status && filterOptions?.status !== 'all') {
      filtered = filtered?.filter(project => project?.status === filterOptions?.status);
    }

    // Apply confidence score filter
    if (filterOptions?.confidenceScore && filterOptions?.confidenceScore !== 'all') {
      filtered = filtered?.filter(project => {
        if (filterOptions?.confidenceScore === 'high') return project?.confidenceScore > 0.8;
        if (filterOptions?.confidenceScore === 'medium') return project?.confidenceScore >= 0.6 && project?.confidenceScore <= 0.8;
        if (filterOptions?.confidenceScore === 'low') return project?.confidenceScore < 0.6;
        return true;
      });
    }

    setFilteredProjects(filtered);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold text-foreground mb-2">
                Panel de Control
              </h1>
              <p className="text-muted-foreground">
                Gestiona y monitorea tus análisis de optimización web con IA
              </p>
            </div>
            <div className="mt-4 lg:mt-0 flex gap-3">
              <Button
                variant="outline"
                iconName="Brain"
                iconPosition="left"
                onClick={generateInsights}
                disabled={isLoadingInsights}
              >
                {isLoadingInsights ? 'Generando...' : 'Generar Insights IA'}
              </Button>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                onClick={() => navigate('/new-analysis-configuration')}
              >
                Nuevo Análisis
              </Button>
            </div>
          </div>

          {/* AI Insights Section */}
          {aiInsights && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-6 mb-8 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">Insights de IA - Gemini</h3>
                <span className="text-sm text-blue-600 dark:text-blue-400">
                  {aiInsights?.projectsAnalyzed} proyectos analizados
                </span>
              </div>
              <div className="prose dark:prose-invert max-w-none">
                <div className="text-sm text-blue-800 dark:text-blue-200 whitespace-pre-wrap">
                  {aiInsights?.insights}
                </div>
              </div>
            </div>
          )}

          {/* System Recommendations Section */}
          {systemRecommendations && (
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-lg p-6 mb-8 border border-amber-200 dark:border-amber-800">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-amber-100 dark:bg-amber-900 rounded-lg">
                  <svg className="w-5 h-5 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-amber-900 dark:text-amber-100">Recomendaciones del Sistema</h3>
                <span className="text-sm text-amber-600 dark:text-amber-400">
                  Powered by Gemini AI
                </span>
              </div>
              <div className="text-sm text-amber-800 dark:text-amber-200 whitespace-pre-wrap">
                {systemRecommendations?.recommendations}
              </div>
            </div>
          )}

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <MetricsCard
              title="Total Proyectos"
              value={totalProjects}
              change="+2 este mes"
              changeType="increase"
              icon="FolderOpen"
              color="primary"
            />
            <MetricsCard
              title="Análisis Activos"
              value={activeCrawls}
              change="En progreso"
              changeType="neutral"
              icon="Activity"
              color="warning"
            />
            <MetricsCard
              title="Completados"
              value={completedAnalyses}
              change="+3 esta semana"
              changeType="increase"
              icon="CheckCircle"
              color="success"
            />
            <MetricsCard
              title="Confianza Promedio"
              value={`${(avgConfidenceScore * 100)?.toFixed(0)}%`}
              change="+5% vs mes anterior"
              changeType="increase"
              icon="TrendingUp"
              color="success"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-6">
              <SearchBar onSearch={handleSearch} onFilter={handleFilter} />
              <ProjectTable
                projects={filteredProjects}
                onSort={handleSort}
                sortField={sortField}
                sortDirection={sortDirection}
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <QuickActions />
              <ActivityFeed activities={mockActivities} />
              <SystemStatus systemHealth={mockSystemHealth} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;