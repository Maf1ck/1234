import React, { useState, useEffect } from 'react';

export default function SmartLoader({ 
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
      setCurrentStep(0);
      setIsComplete(false);
      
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
    }
  }, [isLoading, config.steps.length]);

  if (!isLoading) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 999999,
      animation: 'fadeIn 0.3s ease-out'
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'white',
        padding: '2.5rem 2rem',
        borderRadius: '20px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        maxWidth: '480px',
        width: '90%',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        animation: 'slideInScale 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
      }}>
        {/* Top gradient bar */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }} />

        {/* Header */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          <div style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
            animation: 'pulseScale 2s ease-in-out infinite',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
          }}>
            <span style={{
              fontSize: '2rem',
              color: 'white',
              animation: 'spin 2s linear infinite'
            }}>
              {config.icon}
            </span>
          </div>
          
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: 600,
            color: '#1a202c',
            marginBottom: '0.5rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            {config.title}
          </h3>
          
          <p style={{
            fontSize: '1rem',
            color: '#718096',
            fontWeight: 500,
            margin: 0
          }}>
            {message}
          </p>
        </div>

        {/* Steps */}
        <div style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem'
        }}>
          {config.steps.map((step, index) => (
            <div 
              key={index}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '0.75rem',
                borderRadius: '12px',
                transition: 'all 0.3s ease',
                opacity: index <= currentStep ? 1 : 0.6,
                background: index === currentStep ? 'rgba(102, 126, 234, 0.1)' : 
                           index < currentStep ? 'rgba(102, 126, 234, 0.05)' : 'transparent',
                transform: index === currentStep ? 'translateX(4px)' : 'translateX(0)',
                boxShadow: index === currentStep ? '0 2px 8px rgba(102, 126, 234, 0.1)' : 'none'
              }}
            >
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.875rem',
                fontWeight: 600,
                background: index < currentStep ? 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)' :
                           index === currentStep ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' :
                           '#e2e8f0',
                color: index <= currentStep ? 'white' : '#a0aec0',
                transition: 'all 0.3s ease',
                flexShrink: 0,
                marginTop: '2px',
                transform: index < currentStep ? 'scale(1.1)' : 'scale(1)',
                animation: index === currentStep ? 'pulse 1s infinite' : 'none'
              }}>
                {index < currentStep ? '✓' : index === currentStep ? '⟳' : '○'}
              </div>
              
              <div style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem'
              }}>
                <span style={{
                  fontSize: '0.875rem',
                  fontWeight: index <= currentStep ? 600 : 500,
                  color: index <= currentStep ? '#1a202c' : '#718096',
                  transition: 'all 0.3s ease',
                  textAlign: 'left'
                }}>
                  {step}
                </span>
                
                {index === currentStep && (
                  <div style={{
                    width: '100%',
                    height: '3px',
                    background: '#e2e8f0',
                    borderRadius: '999px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      height: '100%',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '999px',
                      animation: 'progressFill 1.5s ease-in-out infinite',
                      position: 'relative'
                    }}>
                      <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                        animation: 'shimmer 2s infinite'
                      }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Completion message */}
        {isComplete && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.75rem 1.5rem',
            background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
            color: 'white',
            borderRadius: '12px',
            fontWeight: 600,
            marginTop: '1.5rem',
            animation: 'slideInUp 0.5s ease-out'
          }}>
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.875rem',
              fontWeight: 'bold'
            }}>
              ✓
            </div>
            <span>Аналіз завершено!</span>
          </div>
        )}

        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          @keyframes slideInScale {
            from {
              opacity: 0;
              transform: scale(0.8) translateY(20px);
            }
            to {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
          
          @keyframes pulseScale {
            0%, 100% {
              transform: scale(1);
              box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
            }
            50% {
              transform: scale(1.08);
              box-shadow: 0 15px 40px rgba(102, 126, 234, 0.5);
            }
          }
          
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
          
          @keyframes progressFill {
            0% { width: 0%; }
            100% { width: 100%; }
          }
          
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          
          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </div>
  );
}