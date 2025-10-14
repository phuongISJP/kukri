/**
 * useAlert Hook Tests
 * Tests alert/notification state management with various alert types
 */

import {act, renderHook} from '@testing-library/react';
import {useAlert} from '../useAlert';

describe('useAlert', () => {
  describe('Initialization', () => {
    it('SHOULD initialize with closed state WHEN hook is created WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useAlert());

      // then
      expect(result.current.alertState.open).toBe(false);
      expect(result.current.alertState.title).toBe('');
      expect(result.current.alertState.message).toBe('');
      expect(result.current.alertState.type).toBe('info');
    });

    it('SHOULD provide all alert methods WHEN hook is created WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useAlert());

      // then
      expect(result.current.showAlert).toBeInstanceOf(Function);
      expect(result.current.hideAlert).toBeInstanceOf(Function);
      expect(result.current.showSuccess).toBeInstanceOf(Function);
      expect(result.current.showError).toBeInstanceOf(Function);
      expect(result.current.showWarning).toBeInstanceOf(Function);
      expect(result.current.showInfo).toBeInstanceOf(Function);
      expect(result.current.showConfirm).toBeInstanceOf(Function);
    });
  });

  describe('Show Alert', () => {
    it('SHOULD show alert WHEN showAlert is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      // when
      act(() => {
        result.current.showAlert({
          title: 'Test Alert',
          message: 'Test message',
          type: 'info',
        });
      });

      // then
      expect(result.current.alertState.open).toBe(true);
      expect(result.current.alertState.title).toBe('Test Alert');
      expect(result.current.alertState.message).toBe('Test message');
      expect(result.current.alertState.type).toBe('info');
    });

    it('SHOULD include callbacks WHEN showAlert is called with callbacks WHEN condition is met', () => {
      // given
      const onConfirm = jest.fn();
      const onCancel = jest.fn();
      const { result } = renderHook(() => useAlert());

      // when
      act(() => {
        result.current.showAlert({
          title: 'Test',
          message: 'Message',
          type: 'warning',
          onConfirm,
          onCancel,
        });
      });

      // then
      expect(result.current.alertState.onConfirm).toBe(onConfirm);
      expect(result.current.alertState.onCancel).toBe(onCancel);
    });
  });

  describe('Hide Alert', () => {
    it('SHOULD hide alert WHEN hideAlert is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      act(() => {
        result.current.showAlert({
          title: 'Test',
          message: 'Message',
          type: 'info',
        });
      });

      expect(result.current.alertState.open).toBe(true);

      // when
      act(() => {
        result.current.hideAlert();
      });

      // then
      expect(result.current.alertState.open).toBe(false);
    });

    it('SHOULD preserve alert data WHEN hideAlert is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      act(() => {
        result.current.showAlert({
          title: 'Test Alert',
          message: 'Test message',
          type: 'success',
        });
      });

      // when
      act(() => {
        result.current.hideAlert();
      });

      // then
      expect(result.current.alertState.open).toBe(false);
      expect(result.current.alertState.title).toBe('Test Alert');
      expect(result.current.alertState.message).toBe('Test message');
    });
  });

  describe('Success Alert', () => {
    it('SHOULD show success alert WHEN showSuccess is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      // when
      act(() => {
        result.current.showSuccess('Success!', 'Operation completed successfully');
      });

      // then
      expect(result.current.alertState.open).toBe(true);
      expect(result.current.alertState.type).toBe('success');
      expect(result.current.alertState.title).toBe('Success!');
      expect(result.current.alertState.message).toBe('Operation completed successfully');
      expect(result.current.alertState.confirmText).toBe('OK');
      expect(result.current.alertState.showCancelButton).toBe(false);
    });

    it('SHOULD use custom confirm text WHEN provided to showSuccess WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      // when
      act(() => {
        result.current.showSuccess('Success!', 'Done', 'Got it');
      });

      // then
      expect(result.current.alertState.confirmText).toBe('Got it');
    });
  });

  describe('Error Alert', () => {
    it('SHOULD show error alert WHEN showError is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      // when
      act(() => {
        result.current.showError('Error!', 'Something went wrong');
      });

      // then
      expect(result.current.alertState.open).toBe(true);
      expect(result.current.alertState.type).toBe('error');
      expect(result.current.alertState.title).toBe('Error!');
      expect(result.current.alertState.message).toBe('Something went wrong');
      expect(result.current.alertState.showCancelButton).toBe(false);
    });
  });

  describe('Warning Alert', () => {
    it('SHOULD show warning alert WHEN showWarning is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      // when
      act(() => {
        result.current.showWarning('Warning!', 'Please be careful');
      });

      // then
      expect(result.current.alertState.open).toBe(true);
      expect(result.current.alertState.type).toBe('warning');
      expect(result.current.alertState.title).toBe('Warning!');
      expect(result.current.alertState.message).toBe('Please be careful');
    });
  });

  describe('Info Alert', () => {
    it('SHOULD show info alert WHEN showInfo is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      // when
      act(() => {
        result.current.showInfo('Information', 'Here is some information');
      });

      // then
      expect(result.current.alertState.open).toBe(true);
      expect(result.current.alertState.type).toBe('info');
      expect(result.current.alertState.title).toBe('Information');
      expect(result.current.alertState.message).toBe('Here is some information');
    });
  });

  describe('Confirm Dialog', () => {
    it('SHOULD show confirm dialog WHEN showConfirm is called WHEN condition is met', () => {
      // given
      const onConfirm = jest.fn();
      const onCancel = jest.fn();
      const { result } = renderHook(() => useAlert());

      // when
      act(() => {
        result.current.showConfirm(
          'Confirm Action',
          'Are you sure?',
          onConfirm,
          onCancel
        );
      });

      // then
      expect(result.current.alertState.open).toBe(true);
      expect(result.current.alertState.type).toBe('warning');
      expect(result.current.alertState.title).toBe('Confirm Action');
      expect(result.current.alertState.message).toBe('Are you sure?');
      expect(result.current.alertState.showCancelButton).toBe(true);
      expect(result.current.alertState.confirmText).toBe('Confirm');
      expect(result.current.alertState.cancelText).toBe('Cancel');
      expect(result.current.alertState.onConfirm).toBe(onConfirm);
      expect(result.current.alertState.onCancel).toBe(onCancel);
    });

    it('SHOULD use custom button text WHEN provided to showConfirm WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      // when
      act(() => {
        result.current.showConfirm(
          'Delete',
          'Are you sure?',
          undefined,
          undefined,
          'Yes, Delete',
          'No, Keep'
        );
      });

      // then
      expect(result.current.alertState.confirmText).toBe('Yes, Delete');
      expect(result.current.alertState.cancelText).toBe('No, Keep');
    });

    it('SHOULD use custom alert type WHEN provided to showConfirm WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      // when
      act(() => {
        result.current.showConfirm(
          'Info',
          'Message',
          undefined,
          undefined,
          'OK',
          'Cancel',
          'info'
        );
      });

      // then
      expect(result.current.alertState.type).toBe('info');
    });
  });

  describe('Sequential Alerts', () => {
    it('SHOULD replace previous alert WHEN new alert is shown WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAlert());

      act(() => {
        result.current.showInfo('First Alert', 'First message');
      });

      expect(result.current.alertState.title).toBe('First Alert');

      // when
      act(() => {
        result.current.showSuccess('Second Alert', 'Second message');
      });

      // then
      expect(result.current.alertState.title).toBe('Second Alert');
      expect(result.current.alertState.type).toBe('success');
    });
  });
});
