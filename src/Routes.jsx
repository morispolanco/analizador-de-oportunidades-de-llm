import React from 'react';
import { BrowserRouter, Routes as RouterRoutes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import Dashboard from './pages/dashboard';
import NewAnalysisConfiguration from './pages/new-analysis-configuration';
import AnalysisResults from './pages/analysis-results';
import AnalysisProgressTracking from './pages/analysis-progress-tracking';
import GeminiDemo from './pages/gemini-demo';
import NotFound from './pages/NotFound';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/new-analysis-configuration" element={<NewAnalysisConfiguration />} />
          <Route path="/analysis-results" element={<AnalysisResults />} />
          <Route path="/analysis-progress-tracking" element={<AnalysisProgressTracking />} />
          <Route path="/gemini-demo" element={<GeminiDemo />} />
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;