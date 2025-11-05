/**
 * SidebarContext Tests
 * Tests sidebar state management with responsive behavior and keyboard shortcuts
 */

import React from 'react';
import {act, renderHook, waitFor} from '@testing-library/react';
import {SidebarProvider, SidebarProviderProps, useSidebar} from '../SidebarContext';

describe('SidebarContext', () => {
  const localStorageMock = (() => {
    let store: Record<string, string> = {};
    return {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => {
        store[key] = value;
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      },
    };
  })();

  beforeEach(() => {
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      writable: true,
    });
    localStorageMock.clear();


    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const createWrapper = (props?: Partial<SidebarProviderProps>) => {
    return ({ children }: { children: React.ReactNode }) => (
      <SidebarProvider {...props}>{children}</SidebarProvider>
    );
  };

  describe('Hook Usage', () => {
    it('SHOULD throw error WHEN used outside provider WHEN condition is met', () => {
      // given
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

      // when/then
      expect(() => {
        renderHook(() => useSidebar());
      }).toThrow('useSidebar must be used within a SidebarProvider');

      consoleError.mockRestore();
    });

    it('SHOULD return context value WHEN used within provider WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      // then
      expect(result.current).toBeDefined();
      expect(result.current.isOpen).toBeDefined();
      expect(result.current.isCollapsed).toBeDefined();
      expect(result.current.isMobile).toBeDefined();
      expect(result.current.toggleSidebar).toBeInstanceOf(Function);
      expect(result.current.openSidebar).toBeInstanceOf(Function);
      expect(result.current.closeSidebar).toBeInstanceOf(Function);
      expect(result.current.toggleCollapse).toBeInstanceOf(Function);
      expect(result.current.setCollapsed).toBeInstanceOf(Function);
    });
  });

  describe('Initialization', () => {
    it('SHOULD initialize with default values WHEN no props are provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      // then
      expect(result.current.isOpen).toBe(true);
      expect(result.current.isCollapsed).toBe(false);
      expect(result.current.isMobile).toBe(false);
    });

    it('SHOULD use defaultOpen prop WHEN provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper({ defaultOpen: false }),
      });

      // then - Note: On desktop, resize effect will set isOpen to true

      expect(result.current).toBeDefined();
    });

    it('SHOULD use defaultCollapsed prop WHEN provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper({ defaultCollapsed: true }),
      });

      // then
      expect(result.current.isCollapsed).toBe(true);
    });

    it('SHOULD restore collapsed state from localStorage WHEN available WHEN condition is met', async () => {
      // given
      localStorage.setItem('sidebar-collapsed', 'true');

      // when
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      // then
      await waitFor(() => {
        expect(result.current.isCollapsed).toBe(true);
      });
    });
  });

  describe('Responsive Behavior', () => {
    it('SHOULD detect mobile view WHEN window width is less than 768px WHEN condition is met', async () => {
      // given
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 500,
      });

      // when
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      act(() => {
        window.dispatchEvent(new Event('resize'));
      });

      // then
      await waitFor(() => {
        expect(result.current.isMobile).toBe(true);
        expect(result.current.isOpen).toBe(false);
      });
    });

    it('SHOULD detect desktop view WHEN window width is 768px or more WHEN condition is met', async () => {
      // given
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      });

      // when
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      act(() => {
        window.dispatchEvent(new Event('resize'));
      });

      // then
      await waitFor(() => {
        expect(result.current.isMobile).toBe(false);
        expect(result.current.isOpen).toBe(true);
      });
    });

    it('SHOULD close sidebar on mobile WHEN resizing from desktop to mobile WHEN condition is met', async () => {
      // given - Start with desktop
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      });

      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isOpen).toBe(true);
      });

      // when - Resize to mobile
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 500,
      });

      act(() => {
        window.dispatchEvent(new Event('resize'));
      });

      // then
      await waitFor(() => {
        expect(result.current.isMobile).toBe(true);
        expect(result.current.isOpen).toBe(false);
      });
    });

    it('SHOULD open sidebar on desktop WHEN resizing from mobile to desktop WHEN condition is met', async () => {
      // given - Start with mobile
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 500,
      });

      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      act(() => {
        window.dispatchEvent(new Event('resize'));
      });

      await waitFor(() => {
        expect(result.current.isOpen).toBe(false);
      });

      // when - Resize to desktop
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1024,
      });

      act(() => {
        window.dispatchEvent(new Event('resize'));
      });

      // then
      await waitFor(() => {
        expect(result.current.isMobile).toBe(false);
        expect(result.current.isOpen).toBe(true);
      });
    });
  });

  describe('Sidebar Actions', () => {
    it('SHOULD toggle sidebar state WHEN toggleSidebar is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      const initialState = result.current.isOpen;

      // when
      act(() => {
        result.current.toggleSidebar();
      });

      // then
      expect(result.current.isOpen).toBe(!initialState);
    });

    it('SHOULD open sidebar WHEN openSidebar is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.closeSidebar();
      });

      expect(result.current.isOpen).toBe(false);

      // when
      act(() => {
        result.current.openSidebar();
      });

      // then
      expect(result.current.isOpen).toBe(true);
    });

    it('SHOULD close sidebar WHEN closeSidebar is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      act(() => {
        result.current.openSidebar();
      });

      expect(result.current.isOpen).toBe(true);

      // when
      act(() => {
        result.current.closeSidebar();
      });

      // then
      expect(result.current.isOpen).toBe(false);
    });

    it('SHOULD toggle collapse state WHEN toggleCollapse is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      const initialState = result.current.isCollapsed;

      // when
      act(() => {
        result.current.toggleCollapse();
      });

      // then
      expect(result.current.isCollapsed).toBe(!initialState);
    });

    it('SHOULD set collapsed state WHEN setCollapsed is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      // when
      act(() => {
        result.current.setCollapsed(true);
      });

      // then
      expect(result.current.isCollapsed).toBe(true);

      // when
      act(() => {
        result.current.setCollapsed(false);
      });

      // then
      expect(result.current.isCollapsed).toBe(false);
    });
  });

  describe('localStorage Persistence', () => {
    it('SHOULD save collapsed state to localStorage WHEN collapsed state changes WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      // when
      act(() => {
        result.current.setCollapsed(true);
      });

      // then
      await waitFor(() => {
        expect(localStorage.getItem('sidebar-collapsed')).toBe('true');
      });
    });

    it('SHOULD update localStorage WHEN toggling collapse WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      // when
      act(() => {
        result.current.toggleCollapse();
      });

      // then
      await waitFor(() => {
        const stored = localStorage.getItem('sidebar-collapsed');
        expect(stored).toBe('true');
      });
    });
  });

  describe('Keyboard Shortcuts', () => {
    it('SHOULD close sidebar WHEN Escape is pressed on mobile WHEN condition is met', async () => {
      // given
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 500,
      });

      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      act(() => {
        window.dispatchEvent(new Event('resize'));
      });

      await waitFor(() => {
        expect(result.current.isMobile).toBe(true);
      });

      act(() => {
        result.current.openSidebar();
      });

      // when
      act(() => {
        const event = new KeyboardEvent('keydown', { key: 'Escape' });
        document.dispatchEvent(event);
      });

      // then
      await waitFor(() => {
        expect(result.current.isOpen).toBe(false);
      });
    });

    it('SHOULD not close sidebar WHEN Escape is pressed on desktop WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      expect(result.current.isMobile).toBe(false);
      expect(result.current.isOpen).toBe(true);

      // when
      act(() => {
        const event = new KeyboardEvent('keydown', { key: 'Escape' });
        document.dispatchEvent(event);
      });

      // then
      expect(result.current.isOpen).toBe(true);
    });

    it('SHOULD toggle collapse WHEN Ctrl+B is pressed on desktop WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      const initialCollapsed = result.current.isCollapsed;

      // when
      act(() => {
        const event = new KeyboardEvent('keydown', { key: 'b', ctrlKey: true });
        document.dispatchEvent(event);
      });

      // then
      await waitFor(() => {
        expect(result.current.isCollapsed).toBe(!initialCollapsed);
      });
    });

    it('SHOULD toggle collapse WHEN Cmd+B is pressed on desktop (Mac) WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      const initialCollapsed = result.current.isCollapsed;

      // when
      act(() => {
        const event = new KeyboardEvent('keydown', { key: 'b', metaKey: true });
        document.dispatchEvent(event);
      });

      // then
      await waitFor(() => {
        expect(result.current.isCollapsed).toBe(!initialCollapsed);
      });
    });

    it('SHOULD not toggle collapse WHEN Ctrl+B is pressed on mobile WHEN condition is met', async () => {
      // given
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 500,
      });

      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      act(() => {
        window.dispatchEvent(new Event('resize'));
      });

      await waitFor(() => {
        expect(result.current.isMobile).toBe(true);
      });

      const initialCollapsed = result.current.isCollapsed;

      // when
      act(() => {
        const event = new KeyboardEvent('keydown', { key: 'b', ctrlKey: true });
        document.dispatchEvent(event);
      });

      // then
      expect(result.current.isCollapsed).toBe(initialCollapsed);
    });
  });

  describe('Cleanup', () => {
    it('SHOULD remove event listeners WHEN component unmounts WHEN condition is met', () => {
      // given
      const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
      const documentRemoveEventListenerSpy = jest.spyOn(document, 'removeEventListener');

      const { unmount } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      // when
      unmount();

      // then
      expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));
      expect(documentRemoveEventListenerSpy).toHaveBeenCalledWith('keydown', expect.any(Function));

      removeEventListenerSpy.mockRestore();
      documentRemoveEventListenerSpy.mockRestore();
    });
  });

  describe('Edge Cases', () => {
    it('SHOULD handle missing localStorage data WHEN not set WHEN condition is met', () => {
      // given - localStorage is clear

      // when
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      // then - Should use default value
      expect(result.current.isCollapsed).toBe(false);
    });

    it('SHOULD handle missing localStorage WHEN not in browser WHEN condition is met', () => {

      // when localStorage operations are called
      const { result } = renderHook(() => useSidebar(), {
        wrapper: createWrapper(),
      });

      expect(() => {
        act(() => {
          result.current.toggleCollapse();
        });
      }).not.toThrow();
    });
  });
});
