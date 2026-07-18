'use client';
import React, { createContext, useContext, useState, useCallback } from 'react';
import styles from './Toast.module.css';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastItem {
  id: string;
  title: string;
  message?: string;
  type: ToastType;
  duration?: number;
}

interface ToastContextType {
  toast: (title: string, message?: string, type?: ToastType, duration?: number) => void;
  success: (title: string, message?: string) => void;
  error: (title: string, message?: string) => void;
  info: (title: string, message?: string) => void;
  warning: (title: string, message?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (title: string, message?: string, type: ToastType = 'info', duration = 4000) => {
      const id = `${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev, { id, title, message, type, duration }]);
      
      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  const success = useCallback((title: string, message?: string) => toast(title, message, 'success'), [toast]);
  const error = useCallback((title: string, message?: string) => toast(title, message, 'error'), [toast]);
  const info = useCallback((title: string, message?: string) => toast(title, message, 'info'), [toast]);
  const warning = useCallback((title: string, message?: string) => toast(title, message, 'warning'), [toast]);

  return (
    <ToastContext.Provider value={{ toast, success, error, info, warning }}>
      {children}
      <div className={styles.toastContainer} role="live" aria-live="assertive">
        {toasts.map((t) => {
          const typeClass = styles[t.type] || styles.info;
          
          return (
            <div key={t.id} className={`${styles.toast} ${typeClass}`}>
              <div className={styles.toastContent}>
                {t.type === 'success' && (
                  <span className={styles.icon}>✓</span>
                )}
                {t.type === 'error' && (
                  <span className={styles.icon}>✕</span>
                )}
                {t.type === 'warning' && (
                  <span className={styles.icon}>!</span>
                )}
                {t.type === 'info' && (
                  <span className={styles.icon}>ℹ</span>
                )}
                
                <div className={styles.textWrap}>
                  <div className={styles.title}>{t.title}</div>
                  {t.message && <div className={styles.message}>{t.message}</div>}
                </div>
              </div>

              <button className={styles.closeBtn} onClick={() => removeToast(t.id)} aria-label="Dismiss">
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

export { ToastProvider as SnackbarProvider };
