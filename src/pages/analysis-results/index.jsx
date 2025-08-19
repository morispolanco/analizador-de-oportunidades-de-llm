import React, { useState, useMemo, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ResultsSummaryHeader from './components/ResultsSummaryHeader';
import PriorityMatrixChart from './components/PriorityMatrixChart';
import FilterPanel from './components/FilterPanel';
import OpportunityCard from './components/OpportunityCard';
import SortingControls from './components/SortingControls';
import Button from '../../components/ui/Button';
import { analyzeWebsiteOptimization } from '../../services/geminiServices';

const AnalysisResults = () => {
  // State management
  const [filters, setFilters] = useState({
    confidenceThreshold: 60,
    processTypes: ['forms', 'faqs', 'content', 'navigation', 'search'],
    complexityLevels: ['low', 'medium', 'high']
  });

  const [sortBy, setSortBy] = useState('confidence');
  const [sortOrder, setSortOrder] = useState('desc');
  const [opportunities, setOpportunities] = useState([]);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
  const [geminiAnalysis, setGeminiAnalysis] = useState(null);

  // Mock data for fallback
  const mockOpportunities = [
    {
      id: 1,
      title: "Automatización de Formulario de Contacto",
      description: "Implementar respuestas automáticas inteligentes basadas en LLM para consultas de contacto frecuentes.",
      confidence: 92,
      difficulty: 3,
      affectedPages: 5,
      estimatedCost: 8500,
      processType: 'forms',
      technicalArchitecture: `Arquitectura basada en microservicios:\n\n1. API Gateway para enrutamiento de consultas\n2. Servicio de clasificación de intenciones con LLM\n3. Base de datos de respuestas predefinidas\n4. Sistema de escalación para consultas complejas\n5. Dashboard de monitoreo en tiempo real`,
      implementationSteps: [
        "Análisis de consultas históricas y categorización",
        "Configuración del modelo LLM para clasificación de intenciones",
        "Desarrollo de API de respuestas automáticas",
        "Integración con sistema de tickets existente",
        "Pruebas A/B con usuarios reales",
        "Despliegue gradual y monitoreo"
      ],
      costBreakdown: {
        development: 5500,
        testing: 1500,
        deployment: 1500
      },
      mvpTimeline: {
        duration: "6-8 semanas",
        milestones: ["Prototipo funcional", "Integración básica", "Pruebas piloto", "Lanzamiento"],
        resources: "2 desarrolladores, 1 especialista en LLM"
      }
    },
    {
      id: 2,
      title: "Optimización de Sección FAQ Inteligente",
      description: "Transformar FAQ estática en sistema dinámico con búsqueda semántica y respuestas contextuales.",
      confidence: 87,
      difficulty: 5,
      affectedPages: 12,
      estimatedCost: 15200,
      processType: 'faqs',
      technicalArchitecture: `Sistema de búsqueda semántica avanzado:\n\n1. Indexación vectorial de contenido FAQ\n2. Motor de búsqueda semántica con embeddings\n3. Generación de respuestas contextuales\n4. Sistema de feedback y mejora continua\n5. Analytics de consultas y satisfacción`,
      implementationSteps: [
        "Auditoría y restructuración del contenido FAQ existente",
        "Implementación de embeddings vectoriales",
        "Desarrollo del motor de búsqueda semántica",
        "Integración con LLM para respuestas contextuales",
        "Sistema de feedback y métricas de satisfacción",
        "Optimización basada en patrones de uso"
      ],
      costBreakdown: {
        development: 9800,
        testing: 2700,
        deployment: 2700
      },
      mvpTimeline: {
        duration: "10-12 semanas",
        milestones: ["Motor de búsqueda básico", "Integración LLM", "Sistema de feedback", "Optimización"],
        resources: "3 desarrolladores, 1 especialista en NLP, 1 UX designer"
      }
    },
    {
      id: 3,
      title: "Detección de Patrones de Contenido Duplicado",
      description: "Sistema automatizado para identificar y consolidar contenido repetitivo usando análisis de similitud semántica.",
      confidence: 78,
      difficulty: 7,
      affectedPages: 28,
      estimatedCost: 22300,
      processType: 'content',
      technicalArchitecture: `Pipeline de procesamiento de contenido:\n\n1. Crawler inteligente para extracción de contenido\n2. Análisis de similitud semántica con transformers\n3. Algoritmos de clustering para agrupación\n4. Dashboard de gestión de contenido duplicado\n5. API para integración con CMS existente`,
      implementationSteps: [
        "Desarrollo del crawler de contenido web",
        "Implementación de algoritmos de similitud semántica",
        "Sistema de clustering y agrupación automática",
        "Dashboard para revisión manual de duplicados",
        "Integración con sistema de gestión de contenido",
        "Automatización de procesos de consolidación"
      ],
      costBreakdown: {
        development: 14500,
        testing: 4200,
        deployment: 3600
      },
      mvpTimeline: {
        duration: "14-16 semanas",
        milestones: ["Crawler funcional", "Análisis de similitud", "Dashboard básico", "Integración CMS"],
        resources: "4 desarrolladores, 1 especialista en ML, 1 content manager"
      }
    },
    {
      id: 4,
      title: "Optimización de Navegación Adaptativa",
      description: "Sistema de navegación que se adapta dinámicamente basado en patrones de comportamiento del usuario.",
      confidence: 71,
      difficulty: 8,
      affectedPages: 45,
      estimatedCost: 31800,
      processType: 'navigation',
      technicalArchitecture: `Sistema de personalización avanzado:\n\n1. Tracking de comportamiento de usuario en tiempo real\n2. Motor de recomendaciones basado en ML\n3. A/B testing automático de layouts\n4. Sistema de personalización de menús\n5. Analytics predictivo de navegación`,
      implementationSteps: [
        "Implementación de tracking avanzado de comportamiento",
        "Desarrollo del motor de recomendaciones",
        "Sistema de A/B testing automático",
        "Personalización dinámica de elementos de navegación",
        "Dashboard de analytics predictivo",
        "Optimización continua basada en métricas"
      ],
      costBreakdown: {
        development: 20500,
        testing: 6200,
        deployment: 5100
      },
      mvpTimeline: {
        duration: "18-20 semanas",
        milestones: ["Tracking básico", "Motor de recomendaciones", "A/B testing", "Personalización completa"],
        resources: "5 desarrolladores, 2 especialistas en ML, 1 UX researcher"
      }
    },
    {
      id: 5,
      title: "Búsqueda Inteligente con Procesamiento de Lenguaje Natural",
      description: "Reemplazar búsqueda básica con sistema avanzado que comprende consultas en lenguaje natural.",
      confidence: 84,
      difficulty: 6,
      affectedPages: 8,
      estimatedCost: 18700,
      processType: 'search',
      technicalArchitecture: `Motor de búsqueda inteligente:\n\n1. Procesamiento de consultas en lenguaje natural\n2. Índice semántico con embeddings contextuales\n3. Ranking inteligente basado en relevancia\n4. Sugerencias automáticas y corrección de errores\n5. Analytics de búsqueda y optimización continua`,
      implementationSteps: [
        "Análisis de patrones de búsqueda actuales",
        "Implementación de procesamiento NLP",
        "Desarrollo del índice semántico",
        "Sistema de ranking y relevancia",
        "Interfaz de búsqueda mejorada",
        "Monitoreo y optimización de resultados"
      ],
      costBreakdown: {
        development: 12200,
        testing: 3500,
        deployment: 3000
      },
      mvpTimeline: {
        duration: "12-14 semanas",
        milestones: ["NLP básico", "Índice semántico", "Ranking inteligente", "Interfaz optimizada"],
        resources: "3 desarrolladores, 1 especialista en NLP, 1 UX designer"
      }
    }
  ];

  // Generate real analysis using Gemini
  const generateAnalysis = async (websiteUrl = 'https://ejemplo-website.com') => {
    if (isLoadingAnalysis || !import.meta.env?.VITE_GEMINI_API_KEY) return;
    
    setIsLoadingAnalysis(true);
    try {
      const analysis = await analyzeWebsiteOptimization(websiteUrl, 'Sample website content for analysis');
      setGeminiAnalysis(analysis);
      
      // For now, continue using mock data as structured opportunities
      // In production, you would parse the Gemini analysis into structured data
      setOpportunities(mockOpportunities);
    } catch (error) {
      console.error('Error generating analysis:', error);
      // Fallback to mock data
      setOpportunities(mockOpportunities);
    } finally {
      setIsLoadingAnalysis(false);
    }
  };

  useEffect(() => {
    setOpportunities(mockOpportunities);
    
    // Generate analysis if API key is available
    if (import.meta.env?.VITE_GEMINI_API_KEY && import.meta.env?.VITE_GEMINI_API_KEY !== 'your-vite-gemini-api-key') {
      generateAnalysis();
    }
  }, []);

  // Filter and sort opportunities
  const filteredAndSortedOpportunities = useMemo(() => {
    let filtered = opportunities?.filter(opportunity => {
      // Confidence threshold filter
      if (opportunity?.confidence < filters?.confidenceThreshold) return false;
      
      // Process type filter
      if (!filters?.processTypes?.includes(opportunity?.processType)) return false;
      
      // Complexity level filter
      const complexityLevel = opportunity?.difficulty <= 3 ? 'low' : 
                             opportunity?.difficulty <= 7 ? 'medium' : 'high';
      if (!filters?.complexityLevels?.includes(complexityLevel)) return false;
      
      return true;
    });

    // Sort opportunities
    filtered?.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'confidence':
          aValue = a?.confidence;
          bValue = b?.confidence;
          break;
        case 'priority':
          // Priority calculated as confidence/difficulty ratio
          aValue = a?.confidence / a?.difficulty;
          bValue = b?.confidence / b?.difficulty;
          break;
        case 'cost':
          aValue = a?.estimatedCost;
          bValue = b?.estimatedCost;
          break;
        case 'difficulty':
          aValue = a?.difficulty;
          bValue = b?.difficulty;
          break;
        case 'affectedPages':
          aValue = a?.affectedPages;
          bValue = b?.affectedPages;
          break;
        default:
          aValue = a?.confidence;
          bValue = b?.confidence;
      }
      
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });

    return filtered;
  }, [opportunities, filters, sortBy, sortOrder]);

  // Calculate summary statistics
  const summaryStats = useMemo(() => {
    const totalOpportunities = filteredAndSortedOpportunities?.length;
    const averageConfidence = totalOpportunities > 0 
      ? Math.round(filteredAndSortedOpportunities?.reduce((sum, opp) => sum + opp?.confidence, 0) / totalOpportunities)
      : 0;
    const estimatedValue = filteredAndSortedOpportunities?.reduce((sum, opp) => sum + opp?.estimatedCost, 0);
    
    return { totalOpportunities, averageConfidence, estimatedValue };
  }, [filteredAndSortedOpportunities]);

  // Prepare data for priority matrix chart
  const chartData = useMemo(() => {
    return filteredAndSortedOpportunities?.map(opp => ({
      title: opp?.title,
      confidence: opp?.confidence,
      complexity: opp?.difficulty,
      cost: opp?.estimatedCost
    }));
  }, [filteredAndSortedOpportunities]);

  // Event handlers
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleSortChange = (newSortBy, newSortOrder) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
  };

  const handleClearFilters = () => {
    setFilters({
      confidenceThreshold: 0,
      processTypes: ['forms', 'faqs', 'content', 'navigation', 'search'],
      complexityLevels: ['low', 'medium', 'high']
    });
  };

  const handleExportJSON = () => {
    const dataToExport = {
      summary: summaryStats,
      opportunities: filteredAndSortedOpportunities,
      geminiAnalysis: geminiAnalysis,
      exportDate: new Date()?.toISOString(),
      filters: filters
    };
    
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analisis-resultados-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    // Mock PDF export - in real implementation would use a PDF library
    alert('Funcionalidad de exportación PDF estará disponible próximamente. Los datos se han preparado para exportación.');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Resultados del Análisis
                </h1>
                <p className="text-muted-foreground">
                  Oportunidades de optimización identificadas con recomendaciones detalladas de implementación LLM.
                </p>
              </div>
              <div className="mt-4 lg:mt-0">
                <Button
                  variant="outline"
                  iconName="Sparkles"
                  iconPosition="left"
                  onClick={() => generateAnalysis('https://nuevo-sitio.com')}
                  disabled={isLoadingAnalysis}
                >
                  {isLoadingAnalysis ? 'Analizando...' : 'Nuevo Análisis IA'}
                </Button>
              </div>
            </div>
          </div>

          {/* Gemini Analysis Section */}
          {geminiAnalysis && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-6 mb-8 border border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <svg className="w-5 h-5 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100">Análisis Gemini AI</h3>
                <span className="text-sm text-purple-600 dark:text-purple-400">
                  {geminiAnalysis?.websiteUrl}
                </span>
              </div>
              <div className="prose dark:prose-invert max-w-none">
                <div className="text-sm text-purple-800 dark:text-purple-200 whitespace-pre-wrap max-h-96 overflow-y-auto">
                  {geminiAnalysis?.rawAnalysis}
                </div>
              </div>
            </div>
          )}

          <ResultsSummaryHeader 
            totalOpportunities={summaryStats?.totalOpportunities}
            averageConfidence={summaryStats?.averageConfidence}
            estimatedValue={summaryStats?.estimatedValue}
          />

          <PriorityMatrixChart data={chartData} />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <FilterPanel
                filters={filters}
                onFilterChange={handleFilterChange}
                onExportJSON={handleExportJSON}
                onExportPDF={handleExportPDF}
                onClearFilters={handleClearFilters}
              />
            </div>

            <div className="lg:col-span-3">
              <SortingControls
                sortBy={sortBy}
                sortOrder={sortOrder}
                onSortChange={handleSortChange}
                resultsCount={filteredAndSortedOpportunities?.length}
              />

              <div className="space-y-6">
                {filteredAndSortedOpportunities?.length > 0 ? (
                  filteredAndSortedOpportunities?.map(opportunity => (
                    <OpportunityCard 
                      key={opportunity?.id} 
                      opportunity={opportunity} 
                    />
                  ))
                ) : (
                  <div className="text-center py-12">
                    <div className="text-muted-foreground mb-4">
                      No se encontraron oportunidades que coincidan con los filtros actuales.
                    </div>
                    <button
                      onClick={handleClearFilters}
                      className="text-primary hover:text-primary/80 font-medium"
                    >
                      Limpiar filtros para ver todos los resultados
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AnalysisResults;