import React, { useState, useEffect } from 'react';
import './StatusLoader.css';

export default function StatusLoader({ 
  isLoading, 
  message = "Обробка результатів...", 
  status = "processing",
  progress = 0 
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const statusConfig = {
    processing: {
      title: "Аналізуємо ваш малюнок",
      steps: [
        "Завантаження зображення...",
        "Підготовка до аналізу...",
        "Порівняння з еталоном...",
        "Розрахунок точності...",
        "Генерація рекомендацій..."
      ],
      icon: "⟳"
    },
    uploading: {
      title: "Завантажуємо файл",
      steps: [
        "Підготовка файлу...",
        "Відправка на сервер...",
        "Обробка зображення...",
        "Аналіз результатів...",
        "Підготовка відповіді..."
      ],
      icon: "⬆"
    },
    analyzing: {
      title: "Аналізуємо результати",
      steps: [
        "Обробка даних...",
        "Порівняння з еталоном...",
        "Розрахунок точності...",
        "Аналіз помилок...",
        "Створення рекомендацій..."
      ],
      icon: "🔍"
    }
  };

  const config = statusConfig[status] || statusConfig.processing;

  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= config.steps.length - 1) {
            clearInterval(interval);
            setIsComplete(true);
            return config.steps.length - 1;
          }
          return prev + 1;
        });
      }, 1500);

      return () => clearInterval(interval);
    } else {
      setCurrentStep(0);
      setIsComplete(false);
    }
  }, [isLoading, config.steps.length]);

  if (!isLoading) return null;

  return (
    <div className="status-loader-overlay">
      <div className="status-loader-container">
        <div className="status-loader-header">
          <div className="status-icon">
            <span className="icon">{config.icon}</span>
          </div>
          <h3>{config.title}</h3>
          <p>{message}</p>
        </div>
        
        <div className="status-steps">
          {config.steps.map((step, index) => (
            <div 
              key={index}
              className={`status-step ${index <= currentStep ? 'active' : ''} ${index === currentStep ? 'current' : ''}`}
            >
              <div className="step-indicator">
                {index < currentStep ? '✓' : index === currentStep ? '⟳' : '○'}
              </div>
              <div className="step-content">
                <span className="step-text">{step}</span>
                {index === currentStep && (
                  <div className="step-progress">
                    <div className="step-progress-bar">
                      <div className="step-progress-fill"></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {isComplete && (
          <div className="completion-message">
            <div className="completion-icon">✓</div>
            <span>Аналіз завершено!</span>
          </div>
        )}
      </div>
    </div>
  );
}
