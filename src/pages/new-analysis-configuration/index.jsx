import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Button from '../../components/ui/Button';
import StepIndicator from './components/StepIndicator';
import UrlConfigurationStep from './components/UrlConfigurationStep';
import CrawlingSettingsStep from './components/CrawlingSettingsStep';
import AnalysisParametersStep from './components/AnalysisParametersStep';
import ReviewStep from './components/ReviewStep';
import ConfigurationSummary from './components/ConfigurationSummary';
import Icon from '../../components/AppIcon';

const NewAnalysisConfiguration = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [configuration, setConfiguration] = useState({
    url: '',
    includeSubdomains: false,
    pathRestrictions: [],
    crawlDepth: 3,
    timeLimit: 30,
    respectRobots: true,
    enableJavaScript: false,
    confidenceThreshold: 0.7,
    processTypes: [false, false, false, false],
    geminiApiKey: ''
  });

  const totalSteps = 4;

  const handleConfigurationChange = (updates) => {
    setConfiguration(prev => ({ ...prev, ...updates }));
  };

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveConfiguration = () => {
    // Mock save configuration
    const savedConfigurations = JSON.parse(localStorage.getItem('analysisConfigurations') || '[]');
    const newConfiguration = {
      ...configuration,
      id: Date.now(),
      name: `Análisis ${new URL(configuration.url)?.hostname}`,
      createdAt: new Date()?.toISOString(),
      status: 'saved'
    };
    savedConfigurations?.push(newConfiguration);
    localStorage.setItem('analysisConfigurations', JSON.stringify(savedConfigurations));
    
    alert('Configuración guardada exitosamente');
  };

  const handleStartAnalysis = async () => {
    setIsLoading(true);
    
    // Mock analysis start process
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Save configuration with analysis status
      const analysisConfigurations = JSON.parse(localStorage.getItem('analysisConfigurations') || '[]');
      const analysisConfiguration = {
        ...configuration,
        id: Date.now(),
        name: `Análisis ${new URL(configuration.url)?.hostname}`,
        createdAt: new Date()?.toISOString(),
        status: 'running',
        progress: 0
      };
      analysisConfigurations?.push(analysisConfiguration);
      localStorage.setItem('analysisConfigurations', JSON.stringify(analysisConfigurations));
      
      // Navigate to progress tracking
      navigate('/analysis-progress-tracking');
    } catch (error) {
      alert('Error al iniciar el análisis. Por favor, inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return configuration?.url && configuration?.url?.length > 0;
      case 2:
        return configuration?.crawlDepth && configuration?.timeLimit;
      case 3:
        return configuration?.confidenceThreshold !== undefined && 
               configuration?.processTypes?.some(Boolean);
      case 4:
        return true;
      default:
        return false;
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <UrlConfigurationStep
            configuration={configuration}
            onConfigurationChange={handleConfigurationChange}
          />
        );
      case 2:
        return (
          <CrawlingSettingsStep
            configuration={configuration}
            onConfigurationChange={handleConfigurationChange}
          />
        );
      case 3:
        return (
          <AnalysisParametersStep
            configuration={configuration}
            onConfigurationChange={handleConfigurationChange}
          />
        );
      case 4:
        return (
          <ReviewStep
            configuration={configuration}
            onStartAnalysis={handleStartAnalysis}
            isLoading={isLoading}
          />
        );
      default:
        return null;
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return 'Configuración de URL';
      case 2:
        return 'Configuración de Rastreo';
      case 3:
        return 'Parámetros de Análisis';
      case 4:
        return 'Revisión y Confirmación';
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <Icon name="Plus" size={24} className="text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Nueva Configuración de Análisis</h1>
            </div>
            <p className="text-muted-foreground">
              Configura los parámetros para el análisis automatizado de tu sitio web y la detección de oportunidades de optimización con LLM.
            </p>
          </div>

          <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg shadow-subtle">
                <div className="p-6 border-b border-border">
                  <h2 className="text-xl font-semibold text-foreground">{getStepTitle()}</h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Paso {currentStep} de {totalSteps}
                  </p>
                </div>
                
                <div className="p-6">
                  {renderCurrentStep()}
                </div>

                {currentStep < 4 && (
                  <div className="p-6 border-t border-border">
                    <div className="flex justify-between">
                      <Button
                        variant="outline"
                        onClick={handlePreviousStep}
                        disabled={currentStep === 1}
                        iconName="ChevronLeft"
                        iconPosition="left"
                      >
                        Anterior
                      </Button>
                      
                      <div className="flex space-x-3">
                        <Button
                          variant="ghost"
                          onClick={handleSaveConfiguration}
                          iconName="Save"
                          disabled={!configuration?.url}
                        >
                          Guardar
                        </Button>
                        
                        <Button
                          variant="default"
                          onClick={handleNextStep}
                          disabled={!canProceedToNext()}
                          iconName="ChevronRight"
                          iconPosition="right"
                        >
                          Siguiente
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <ConfigurationSummary configuration={configuration} />
                
                <div className="mt-6 bg-card border border-border rounded-lg p-4 shadow-subtle">
                  <div className="flex items-center space-x-2 mb-3">
                    <Icon name="HelpCircle" size={16} className="text-primary" />
                    <h4 className="font-medium text-foreground">¿Necesitas Ayuda?</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Consulta nuestra documentación para obtener más información sobre la configuración de análisis.
                  </p>
                  <Button variant="outline" size="sm" iconName="ExternalLink" fullWidth>
                    Ver Documentación
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NewAnalysisConfiguration;