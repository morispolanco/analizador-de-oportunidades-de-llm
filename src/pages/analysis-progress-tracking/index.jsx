import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import ProgressHeader from './components/ProgressHeader';
import PhaseProgress from './components/PhaseProgress';
import ActivityFeed from './components/ActivityFeed';
import ControlPanel from './components/ControlPanel';
import MetricsSummary from './components/MetricsSummary';
import ErrorLog from './components/ErrorLog';

const AnalysisProgressTracking = () => {
  const navigate = useNavigate();
  
  // Mock WebSocket connection state
  const [isConnected, setIsConnected] = useState(true);
  const [isRunning, setIsRunning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [crawlSpeed, setCrawlSpeed] = useState('medium');
  
  // Progress data
  const [overallProgress, setOverallProgress] = useState(67);
  const [currentStatus, setCurrentStatus] = useState('Analizando');
  const [estimatedTime, setEstimatedTime] = useState('12 minutos');
  
  // Phase progress data
  const [phases] = useState([
    {
      name: 'Descubrimiento de URLs',
      progress: 100,
      status: 'Completado',
      details: '247 URLs descubiertas en el sitio web'
    },
    {
      name: 'Análisis de Páginas',
      progress: 85,
      status: 'En Progreso',
      details: 'Analizando estructura DOM y contenido'
    },
    {
      name: 'Extracción de Contenido',
      progress: 72,
      status: 'En Progreso',
      details: 'Extrayendo texto, formularios y elementos interactivos'
    },
    {
      name: 'Reconocimiento de Patrones',
      progress: 45,
      status: 'En Progreso',
      details: 'Identificando patrones repetitivos y procesos automatizables'
    },
    {
      name: 'Procesamiento LLM',
      progress: 15,
      status: 'Pendiente',
      details: 'Generando recomendaciones con inteligencia artificial'
    }
  ]);

  // Activity feed data
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: 'url_discovered',
      title: 'Nueva URL descubierta',
      description: 'https://ejemplo.com/contacto - Formulario de contacto detectado',
      timestamp: new Date(Date.now() - 30000),
      confidence: 0.92,
      details: `URL: https://ejemplo.com/contacto\nTipo: Página de contacto\nFormularios detectados: 1\nCampos: nombre, email, teléfono, mensaje\nValidación: JavaScript presente`
    },
    {
      id: 2,
      type: 'form_detected',
      title: 'Formulario complejo identificado',
      description: 'Formulario con 8 campos en /solicitud-presupuesto',
      timestamp: new Date(Date.now() - 120000),
      confidence: 0.87,
      details: `Formulario de solicitud de presupuesto:\n- 8 campos de entrada\n- Validación del lado cliente\n- Integración con CRM potencial\n- Candidato para automatización LLM`
    },
    {
      id: 3,
      type: 'pattern_identified',
      title: 'Patrón repetitivo encontrado',
      description: 'FAQ con 15 preguntas frecuentes sobre servicios',
      timestamp: new Date(Date.now() - 180000),
      confidence: 0.94,
      details: `Sección FAQ identificada:\n- 15 preguntas y respuestas\n- Contenido estructurado\n- Potencial para chatbot automatizado\n- Categorías: servicios, precios, soporte`
    },
    {
      id: 4,
      type: 'analysis_complete',
      title: 'Página analizada completamente',
      description: 'Análisis completo de /servicios - 3 procesos candidatos',
      timestamp: new Date(Date.now() - 240000),
      confidence: 0.89,
      details: `Página /servicios procesada:\n- Contenido extraído: 2,450 palabras\n- Formularios: 2\n- Procesos candidatos: 3\n- Tiempo de análisis: 45 segundos`
    }
  ]);

  // Metrics data
  const [metrics] = useState({
    pagesCrawled: 167,
    formsDetected: 23,
    faqSections: 8,
    processCandidates: 34,
    elapsedTime: '01:23:45',
    avgSpeed: 4.2,
    queuedUrls: 80,
    errors: 3,
    isRunning: true,
    target: {
      pagesCrawled: 250,
      formsDetected: 30,
      faqSections: 12,
      processCandidates: 50
    }
  });

  // Error log data
  const [errors] = useState([
    {
      id: 1,
      url: 'https://ejemplo.com/admin/login',
      type: 'forbidden',
      code: 403,
      message: 'Acceso denegado - Página protegida por autenticación',
      severity: 'medium',
      timestamp: new Date(Date.now() - 300000),
      retryable: false,
      details: `Error HTTP 403: Forbidden\nURL: https://ejemplo.com/admin/login\nRespuesta del servidor: "Access denied - Authentication required"\nHeaders de respuesta:\n- WWW-Authenticate: Basic realm="Admin Area"\n- Content-Type: text/html\nRecomendación: Excluir URLs administrativas del crawling`
    },
    {
      id: 2,
      url: 'https://ejemplo.com/api/data',
      type: 'timeout',
      code: 408,
      message: 'Tiempo de espera agotado - Servidor no responde',
      severity: 'high',
      timestamp: new Date(Date.now() - 600000),
      retryable: true,
      details: `Error de timeout después de 30 segundos\nURL: https://ejemplo.com/api/data\nTipo de contenido: API endpoint\nIntentos realizados: 2/3\nÚltimo intento: ${new Date(Date.now() - 600000)?.toLocaleString('es-ES')}\nRecomendación: Aumentar timeout o excluir endpoints API`
    },
    {
      id: 3,
      url: 'https://ejemplo.com/recursos/documento.pdf',
      type: 'not_found',
      code: 404,
      message: 'Recurso no encontrado - Enlace roto detectado',
      severity: 'low',
      timestamp: new Date(Date.now() - 900000),
      retryable: false,
      details: `Error HTTP 404: Not Found\nURL: https://ejemplo.com/recursos/documento.pdf\nEnlace encontrado en: /recursos/\nTipo de archivo: PDF\nRecomendación: Notificar enlace roto al administrador del sitio`
    }
  ]);

  // Control handlers
  const handlePause = () => {
    setIsPaused(true);
    setIsRunning(false);
    setCurrentStatus('Pausado');
  };

  const handleResume = () => {
    setIsPaused(false);
    setIsRunning(true);
    setCurrentStatus('Analizando');
  };

  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setCurrentStatus('Detenido');
    // Navigate to results
    setTimeout(() => {
      navigate('/analysis-results');
    }, 1000);
  };

  const handleSpeedChange = (newSpeed) => {
    setCrawlSpeed(newSpeed);
  };

  const handleRetryError = (url) => {
    console.log('Retrying URL:', url);
    // Mock retry logic
  };

  const handleClearErrors = () => {
    console.log('Clearing all errors');
    // Mock clear errors logic
  };

  // Simulate real-time updates
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      // Simulate progress updates
      setOverallProgress(prev => {
        const newProgress = Math.min(100, prev + Math.random() * 2);
        if (newProgress >= 100) {
          setCurrentStatus('Completado');
          setIsRunning(false);
          setTimeout(() => navigate('/analysis-results'), 2000);
        }
        return newProgress;
      });

      // Simulate new activities
      if (Math.random() < 0.3) {
        const newActivity = {
          id: Date.now(),
          type: ['url_discovered', 'form_detected', 'pattern_identified']?.[Math.floor(Math.random() * 3)],
          title: 'Nueva actividad detectada',
          description: `Procesando nueva información del sitio web...`,
          timestamp: new Date(),
          confidence: 0.7 + Math.random() * 0.3
        };
        
        setActivities(prev => [newActivity, ...prev?.slice(0, 9)]);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isRunning, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb customItems={[
            { label: 'Inicio', path: '/dashboard' },
            { label: 'Seguimiento de Progreso', path: '/analysis-progress-tracking' }
          ]} />

          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Seguimiento de Análisis
              </h1>
              <p className="text-muted-foreground">
                Monitoreo en tiempo real del proceso de crawling y análisis del sitio web
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
                onClick={() => navigate('/analysis-results')}
              >
                Ver Resultados
              </Button>
              <Button
                variant="ghost"
                iconName="Settings"
                iconPosition="left"
                onClick={() => navigate('/new-analysis-configuration')}
              >
                Nueva Configuración
              </Button>
            </div>
          </div>

          {/* Connection Status */}
          {!isConnected && (
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-2">
                <Icon name="WifiOff" size={20} className="text-warning" />
                <span className="text-warning font-medium">
                  Conexión perdida - Intentando reconectar...
                </span>
              </div>
            </div>
          )}

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Progress and Controls */}
            <div className="lg:col-span-2 space-y-6">
              <ProgressHeader
                overallProgress={overallProgress}
                estimatedTime={estimatedTime}
                currentStatus={currentStatus}
                isActive={isRunning}
              />
              
              <PhaseProgress phases={phases} />
              
              <ActivityFeed 
                activities={activities} 
                isLive={isConnected && isRunning}
              />
            </div>

            {/* Right Column - Controls and Metrics */}
            <div className="space-y-6">
              <ControlPanel
                isRunning={isRunning}
                isPaused={isPaused}
                onPause={handlePause}
                onResume={handleResume}
                onStop={handleStop}
                crawlSpeed={crawlSpeed}
                onSpeedChange={handleSpeedChange}
                canControl={isConnected}
              />
              
              <MetricsSummary metrics={metrics} />
            </div>
          </div>

          {/* Error Log - Full Width */}
          <div className="mt-6">
            <ErrorLog
              errors={errors}
              onRetry={handleRetryError}
              onClearErrors={handleClearErrors}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AnalysisProgressTracking;