import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Button from '../../components/ui/Button';
import GeminiChat from '../../components/GeminiChat';
import { generateTextFromImage, executeFunctionCalling, executeCode } from '../../services/geminiServices';

const GeminiDemo = () => {
  const [imageFile, setImageFile] = useState(null);
  const [imageAnalysis, setImageAnalysis] = useState('');
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  const [functionResult, setFunctionResult] = useState(null);
  const [isExecutingFunction, setIsExecutingFunction] = useState(false);
  const [codeResult, setCodeResult] = useState('');
  const [isExecutingCode, setIsExecutingCode] = useState(false);

  const handleImageUpload = (event) => {
    const file = event?.target?.files?.[0];
    if (file) {
      setImageFile(file);
      setImageAnalysis('');
    }
  };

  const analyzeImage = async () => {
    if (!imageFile || isAnalyzingImage) return;

    setIsAnalyzingImage(true);
    try {
      const analysis = await generateTextFromImage(
        'Analiza esta imagen y describe lo que ves en detalle. Si es una captura de pantalla de un sitio web, proporciona recomendaciones de mejora.',
        imageFile
      );
      setImageAnalysis(analysis);
    } catch (error) {
      console.error('Error analyzing image:', error);
      setImageAnalysis('Error al analizar la imagen. Verifica tu configuración de API.');
    } finally {
      setIsAnalyzingImage(false);
    }
  };

  const testFunctionCalling = async () => {
    setIsExecutingFunction(true);
    try {
      const result = await executeFunctionCalling(
        'Analiza el rendimiento del sitio web https://ejemplo.com y proporciona recomendaciones de SEO para las palabras clave: "optimización web", "análisis seo", "mejora rendimiento"'
      );
      setFunctionResult(result);
    } catch (error) {
      console.error('Error executing function:', error);
      setFunctionResult({ 
        error: 'Error al ejecutar la función. Verifica tu configuración de API.' 
      });
    } finally {
      setIsExecutingFunction(false);
    }
  };

  const testCodeExecution = async () => {
    setIsExecutingCode(true);
    try {
      const result = await executeCode(
        'Crea un gráfico de barras que muestre las métricas de rendimiento web: Core Web Vitals (LCP: 2.1s, FID: 85ms, CLS: 0.05) vs valores recomendados (LCP: 2.5s, FID: 100ms, CLS: 0.1)'
      );
      setCodeResult(result);
    } catch (error) {
      console.error('Error executing code:', error);
      setCodeResult('Error al ejecutar el código. Verifica tu configuración de API.');
    } finally {
      setIsExecutingCode(false);
    }
  };

  // Check if API key is configured
  const isConfigured = import.meta.env?.VITE_GEMINI_API_KEY && 
    import.meta.env?.VITE_GEMINI_API_KEY !== 'your-vite-gemini-api-key';

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Breadcrumb />
          
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Gemini AI - Demostración
            </h1>
            <p className="text-muted-foreground">
              Explora las capacidades de Google Gemini integrado en la aplicación
            </p>
          </div>

          {!isConfigured && (
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-6 mb-8">
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-200 mb-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <span className="font-medium">Configuración de API requerida</span>
              </div>
              <p className="text-amber-700 dark:text-amber-300">
                Para usar todas las funciones de Gemini, configura tu <code>VITE_GEMINI_API_KEY</code> en el archivo .env.
                Puedes obtener tu clave API en{' '}
                <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="underline">
                  Google AI Studio
                </a>
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Chat with Gemini */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Chat Conversacional</h2>
              <GeminiChat />
            </div>

            {/* Multimodal Analysis */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Análisis de Imágenes</h2>
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subir imagen
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="block w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      disabled={!isConfigured}
                    />
                  </div>
                  
                  {imageFile && (
                    <div>
                      <img
                        src={URL.createObjectURL(imageFile)}
                        alt="Preview"
                        className="max-w-full h-32 object-cover rounded-lg"
                      />
                    </div>
                  )}

                  <Button
                    onClick={analyzeImage}
                    disabled={!imageFile || isAnalyzingImage || !isConfigured}
                    className="w-full"
                  >
                    {isAnalyzingImage ? 'Analizando...' : 'Analizar Imagen'}
                  </Button>

                  {imageAnalysis && (
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Análisis:</h4>
                      <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                        {imageAnalysis}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Function Calling */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Llamada a Funciones</h2>
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Prueba la capacidad de Gemini para llamar funciones estructuradas
                  </p>
                  
                  <Button
                    onClick={testFunctionCalling}
                    disabled={isExecutingFunction || !isConfigured}
                    className="w-full"
                  >
                    {isExecutingFunction ? 'Ejecutando...' : 'Probar Function Calling'}
                  </Button>

                  {functionResult && (
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Resultado:</h4>
                      <pre className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap overflow-x-auto">
                        {JSON.stringify(functionResult, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Code Execution */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">Ejecución de Código</h2>
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Gemini puede generar y ejecutar código Python para análisis y visualizaciones
                  </p>
                  
                  <Button
                    onClick={testCodeExecution}
                    disabled={isExecutingCode || !isConfigured}
                    className="w-full"
                  >
                    {isExecutingCode ? 'Ejecutando...' : 'Generar Gráfico de Métricas'}
                  </Button>

                  {codeResult && (
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Resultado:</h4>
                      <div className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap overflow-x-auto">
                        {codeResult}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GeminiDemo;