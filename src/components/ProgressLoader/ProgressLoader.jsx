import React, { useState, useEffect } from 'react';
import './ProgressLoader.css';

export default function ProgressLoader({ isLoading, message = "Обробка результатів...", progress = 0 }) {
  const [currentProgress, setCurrentProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    "Підготовка зображення...",
    "Аналіз форми літери...",
    "Порівняння з еталоном...",
    "Розрахунок точності...",
    "Генерація рекомендацій..."
  ];

  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setCurrentProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + Math.random() * 15;
        });
      }, 200);

      const stepInterval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= steps.length - 1) {
            clearInterval(stepInterval);
            return steps.length - 1;
          }
          return prev + 1;
        });
      }, 1000);

      return () => {
        clearInterval(interval);
        clearInterval(stepInterval);
      };
    } else {
      setCurrentProgress(0);
      setCurrentStep(0);
    }
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <div className="progress-loader-overlay">
      <div className="progress-loader-container">
        <div className="progress-loader-header">
          <div className="progress-loader-spinner">
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
          </div>
          <h3>{message}</h3>
        </div>
        
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${Math.min(currentProgress, 100)}%` }}
            ></div>
          </div>
          <div className="progress-text">
            {Math.round(Math.min(currentProgress, 100))}%
          </div>
        </div>

        <div className="progress-steps">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`progress-step ${index <= currentStep ? 'active' : ''} ${index === currentStep ? 'current' : ''}`}
            >
              <div className="step-indicator">
                {index < currentStep ? '✓' : index === currentStep ? '⟳' : '○'}
              </div>
              <span className="step-text">{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
