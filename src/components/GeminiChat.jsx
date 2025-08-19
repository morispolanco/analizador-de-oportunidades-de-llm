import React, { useState } from 'react';
import { chatWithHistory, streamText } from '../services/geminiServices';
import Button from './ui/Button';

const GeminiChat = () => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);

  const handleSendMessage = async () => {
    if (!inputText?.trim() || isLoading || !import.meta.env?.VITE_GEMINI_API_KEY) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const { response, updatedHistory } = await chatWithHistory(inputText, chatHistory);
      
      const aiMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
      setChatHistory(updatedHistory);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: 'Lo siento, ha ocurrido un error al procesar tu mensaje. Verifica que tienes configurada tu API key de Gemini.',
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStreamMessage = async () => {
    if (!inputText?.trim() || isStreaming || !import.meta.env?.VITE_GEMINI_API_KEY) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsStreaming(true);
    setStreamingMessage('');

    const streamingMessageId = Date.now() + 1;
    const streamingMsg = {
      id: streamingMessageId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isStreaming: true
    };

    setMessages(prev => [...prev, streamingMsg]);

    try {
      await streamText(inputText, (chunk) => {
        setStreamingMessage(prev => prev + chunk);
        setMessages(prev => prev?.map(msg => 
          msg?.id === streamingMessageId 
            ? { ...msg, content: streamingMessage + chunk }
            : msg
        ));
      });

      // Finalize streaming message
      setMessages(prev => prev?.map(msg => 
        msg?.id === streamingMessageId 
          ? { ...msg, isStreaming: false }
          : msg
      ));
    } catch (error) {
      console.error('Error streaming message:', error);
      setMessages(prev => prev?.map(msg => 
        msg?.id === streamingMessageId 
          ? { 
              ...msg, 
              content: 'Error al procesar el mensaje. Verifica tu configuración de API.', 
              isStreaming: false,
              isError: true 
            }
          : msg
      ));
    } finally {
      setIsStreaming(false);
      setStreamingMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setChatHistory([]);
  };

  // Check if API key is configured
  const isConfigured = import.meta.env?.VITE_GEMINI_API_KEY && 
    import.meta.env?.VITE_GEMINI_API_KEY !== 'your-vite-gemini-api-key';

  if (!isConfigured) {
    return (
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
        <div className="flex items-center gap-2 text-amber-800 dark:text-amber-200">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <span className="font-medium">Configuración requerida</span>
        </div>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
          Configura tu VITE_GEMINI_API_KEY en el archivo .env para usar el chat de Gemini.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-96 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">Chat con Gemini</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearChat}
          disabled={messages?.length === 0}
        >
          Limpiar
        </Button>
      </div>
      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages?.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400">
            <p>¡Hola! Soy Gemini, tu asistente de IA.</p>
            <p className="text-sm">Escribe un mensaje para comenzar.</p>
          </div>
        ) : (
          messages?.map((message) => (
            <div
              key={message?.id}
              className={`flex ${message?.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-3/4 rounded-lg p-3 ${
                  message?.role === 'user' ?'bg-blue-500 text-white'
                    : message?.isError
                    ? 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200' :'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{message?.content}</p>
                {message?.isStreaming && (
                  <div className="flex items-center gap-1 mt-1">
                    <div className="w-1 h-1 bg-current rounded-full animate-bounce"></div>
                    <div className="w-1 h-1 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-1 h-1 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
      {/* Input */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e?.target?.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe tu mensaje..."
            className="flex-1 resize-none p-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            rows="2"
            disabled={isLoading || isStreaming}
          />
          <div className="flex flex-col gap-1">
            <Button
              onClick={handleSendMessage}
              disabled={!inputText?.trim() || isLoading || isStreaming}
              size="sm"
            >
              {isLoading ? 'Enviando...' : 'Enviar'}
            </Button>
            <Button
              variant="outline"
              onClick={handleStreamMessage}
              disabled={!inputText?.trim() || isLoading || isStreaming}
              size="sm"
            >
              {isStreaming ? 'Streaming...' : 'Stream'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeminiChat;