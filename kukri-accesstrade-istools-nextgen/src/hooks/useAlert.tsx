'use client';

import { useState, useCallback } from 'react';
import { AlertType } from '@/components/ui/AlertDialog';

export interface AlertState {
  open: boolean;
  title: string;
  message: string;
  type: AlertType;
  confirmText?: string;
  showCancelButton?: boolean;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export const useAlert = () => {
  const [alertState, setAlertState] = useState<AlertState>({
    open: false,
    title: '',
    message: '',
    type: 'info',
  });

  const showAlert = useCallback((options: Omit<AlertState, 'open'>) => {
    setAlertState({
      ...options,
      open: true,
    });
  }, []);

  const hideAlert = useCallback(() => {
    setAlertState((prev) => ({
      ...prev,
      open: false,
    }));
  }, []);

  // Helper methods for common alert types
  const showSuccess = useCallback((title: string, message: string, confirmText = 'OK') => {
    showAlert({
      title,
      message,
      type: 'success',
      confirmText,
      showCancelButton: false,
    });
  }, [showAlert]);

  const showError = useCallback((title: string, message: string, confirmText = 'OK') => {
    showAlert({
      title,
      message,
      type: 'error',
      confirmText,
      showCancelButton: false,
    });
  }, [showAlert]);

  const showWarning = useCallback((title: string, message: string, confirmText = 'OK') => {
    showAlert({
      title,
      message,
      type: 'warning',
      confirmText,
      showCancelButton: false,
    });
  }, [showAlert]);

  const showInfo = useCallback((title: string, message: string, confirmText = 'OK') => {
    showAlert({
      title,
      message,
      type: 'info',
      confirmText,
      showCancelButton: false,
    });
  }, [showAlert]);

  const showConfirm = useCallback((
    title: string,
    message: string,
    onConfirm?: () => void,
    onCancel?: () => void,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    type: AlertType = 'warning'
  ) => {
    showAlert({
      title,
      message,
      type,
      confirmText,
      cancelText,
      showCancelButton: true,
      onConfirm,
      onCancel,
    });
  }, [showAlert]);

  return {
    alertState,
    showAlert,
    hideAlert,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showConfirm,
  };
};
