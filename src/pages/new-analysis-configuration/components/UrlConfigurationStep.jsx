import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const UrlConfigurationStep = ({ configuration, onConfigurationChange }) => {
  const [pathInput, setPathInput] = useState('');
  const [urlError, setUrlError] = useState('');

  const validateUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleUrlChange = (e) => {
    const url = e?.target?.value;
    onConfigurationChange({ url });
    
    if (url && !validateUrl(url)) {
      setUrlError('Por favor, introduce una URL válida (incluye http:// o https://)');
    } else {
      setUrlError('');
    }
  };

  const handleSubdomainChange = (e) => {
    onConfigurationChange({ includeSubdomains: e?.target?.checked });
  };

  const addPathRestriction = () => {
    if (pathInput?.trim()) {
      const newRestrictions = [...(configuration?.pathRestrictions || []), pathInput?.trim()];
      onConfigurationChange({ pathRestrictions: newRestrictions });
      setPathInput('');
    }
  };

  const removePathRestriction = (index) => {
    const newRestrictions = configuration?.pathRestrictions?.filter((_, i) => i !== index);
    onConfigurationChange({ pathRestrictions: newRestrictions });
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      e?.preventDefault();
      addPathRestriction();
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Globe" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Configuración de URL</h3>
        </div>

        <div className="space-y-4">
          <Input
            label="URL Principal del Sitio Web"
            type="url"
            placeholder="https://ejemplo.com"
            value={configuration?.url || ''}
            onChange={handleUrlChange}
            error={urlError}
            description="Introduce la URL completa del sitio web que deseas analizar"
            required
          />

          <Checkbox
            label="Incluir Subdominios"
            description="Analizar también subdominios como blog.ejemplo.com, tienda.ejemplo.com"
            checked={configuration?.includeSubdomains || false}
            onChange={handleSubdomainChange}
          />
        </div>
      </div>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Filter" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Restricciones de Ruta</h3>
        </div>

        <div className="space-y-4">
          <div className="flex space-x-2">
            <Input
              placeholder="/blog, /admin, /api"
              value={pathInput}
              onChange={(e) => setPathInput(e?.target?.value)}
              onKeyPress={handleKeyPress}
              description="Especifica rutas a excluir del análisis (opcional)"
              className="flex-1"
            />
            <Button
              variant="outline"
              onClick={addPathRestriction}
              iconName="Plus"
              disabled={!pathInput?.trim()}
            >
              Añadir
            </Button>
          </div>

          {configuration?.pathRestrictions && configuration?.pathRestrictions?.length > 0 && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Rutas Excluidas:</label>
              <div className="flex flex-wrap gap-2">
                {configuration?.pathRestrictions?.map((path, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 bg-muted px-3 py-1 rounded-md"
                  >
                    <span className="text-sm text-foreground">{path}</span>
                    <button
                      onClick={() => removePathRestriction(index)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Icon name="X" size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-accent mt-0.5" />
          <div className="text-sm text-accent">
            <p className="font-medium mb-1">Consejos de Configuración</p>
            <ul className="space-y-1 text-accent/80">
              <li>• Asegúrate de que la URL sea accesible públicamente</li>
              <li>• Los subdominios pueden aumentar significativamente el tiempo de análisis</li>
              <li>• Excluye rutas administrativas o privadas para obtener mejores resultados</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UrlConfigurationStep;