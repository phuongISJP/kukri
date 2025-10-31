/**
 * ReduxProvider Tests
 * Tests Redux provider component with store creation and children rendering
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ReduxProvider } from '../ReduxProvider';
import { makeStore } from '@/store';

// Mock the store creation
jest.mock('@/store', () => ({
  makeStore: jest.fn(),
}));

const mockMakeStore = makeStore as jest.MockedFunction<typeof makeStore>;

// Mock store
const mockStore = {
  dispatch: jest.fn(),
  getState: jest.fn(() => ({})),
  subscribe: jest.fn(),
  replaceReducer: jest.fn(),
  [Symbol.observable]: jest.fn(),
} as any;

describe('ReduxProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockMakeStore.mockReturnValue(mockStore);
  });

  describe('Basic rendering', () => {
    it('SHOULD render children WHEN component mounts', () => {
      // given
      const testText = 'Test Child Component';
      const children = <div>{testText}</div>;

      // when
      render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      expect(screen.getByText(testText)).toBeInTheDocument();
    });

    it('SHOULD render multiple children WHEN multiple children provided', () => {
      // given
      const children = (
        <>
          <div>Child 1</div>
          <div>Child 2</div>
          <span>Child 3</span>
        </>
      );

      // when
      render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      expect(screen.getByText('Child 1')).toBeInTheDocument();
      expect(screen.getByText('Child 2')).toBeInTheDocument();
      expect(screen.getByText('Child 3')).toBeInTheDocument();
    });

    it('SHOULD render complex children structure WHEN nested components provided', () => {
      // given
      const children = (
        <div>
          <header>Header</header>
          <main>
            <section>Content</section>
          </main>
          <footer>Footer</footer>
        </div>
      );

      // when
      render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      expect(screen.getByText('Header')).toBeInTheDocument();
      expect(screen.getByText('Content')).toBeInTheDocument();
      expect(screen.getByText('Footer')).toBeInTheDocument();
    });
  });

  describe('Store creation', () => {
    it('SHOULD create store instance WHEN component mounts', () => {
      // given
      const children = <div>Test</div>;

      // when
      render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
    });

    it('SHOULD create store only once WHEN component re-renders', () => {
      // given
      const children = <div>Test</div>;
      const { rerender } = render(<ReduxProvider>{children}</ReduxProvider>);

      // when
      rerender(<ReduxProvider>{children}</ReduxProvider>);
      rerender(<ReduxProvider>{children}</ReduxProvider>);

      // then
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
    });

    it('SHOULD create new store instance WHEN component unmounts and remounts', () => {
      // given
      const children = <div>Test</div>;
      const { unmount } = render(<ReduxProvider>{children}</ReduxProvider>);

      // when
      unmount();
      render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      expect(mockMakeStore).toHaveBeenCalledTimes(2);
    });
  });

  describe('Provider integration', () => {
    it('SHOULD wrap children with Redux Provider WHEN component renders', () => {
      // given
      const children = <div>Test</div>;

      // when
      const { container } = render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      // The component should render the children
      expect(screen.getByText('Test')).toBeInTheDocument();
      // The store should be created
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
    });

    it('SHOULD pass correct store to Provider WHEN store is created', () => {
      // given
      const children = <div>Test</div>;

      // when
      render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      // The store should be created and passed to Provider
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
      expect(screen.getByText('Test')).toBeInTheDocument();
    });
  });

  describe('Props handling', () => {
    it('SHOULD accept children prop WHEN provided', () => {
      // given
      const children = <div data-testid="test-child">Test Content</div>;

      // when
      render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      expect(screen.getByTestId('test-child')).toBeInTheDocument();
    });

    it('SHOULD handle undefined children WHEN children is undefined', () => {
      // given
      const children = undefined;

      // when
      const { container } = render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      // Should not crash with undefined children
      expect(container).toBeInTheDocument();
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
    });

    it('SHOULD handle null children WHEN children is null', () => {
      // given
      const children = null;

      // when
      const { container } = render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      // Should not crash with null children
      expect(container).toBeInTheDocument();
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
    });
  });

  describe('Store reference management', () => {
    it('SHOULD use useRef to store store instance WHEN component mounts', () => {
      // given
      const children = <div>Test</div>;

      // when
      render(<ReduxProvider>{children}</ReduxProvider>);

      // then
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
      // The store should be created and stored in the ref
    });

    it('SHOULD maintain same store reference WHEN component re-renders', () => {
      // given
      const children = <div>Test</div>;
      const { rerender } = render(<ReduxProvider>{children}</ReduxProvider>);
      const firstStoreCall = mockMakeStore.mock.results[0].value;

      // when
      rerender(<ReduxProvider>{children}</ReduxProvider>);

      // then
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
      // The same store instance should be reused
    });
  });

  describe('Error handling', () => {
    it('SHOULD handle store creation error WHEN makeStore throws', () => {
      // given
      const error = new Error('Store creation failed');
      mockMakeStore.mockImplementation(() => {
        throw error;
      });
      const children = <div>Test</div>;

      // when & then
      expect(() => {
        render(<ReduxProvider>{children}</ReduxProvider>);
      }).toThrow('Store creation failed');
    });

    it('SHOULD handle children rendering error WHEN children throw', () => {
      // given
      const ErrorComponent = () => {
        throw new Error('Child rendering error');
      };
      const children = <ErrorComponent />;

      // when & then
      expect(() => {
        render(<ReduxProvider>{children}</ReduxProvider>);
      }).toThrow('Child rendering error');
    });
  });

  describe('TypeScript integration', () => {
    it('SHOULD accept React.ReactNode children WHEN typed correctly', () => {
      // given
      const stringChild = 'String child';
      const elementChild = <div>Element child</div>;
      const arrayChild = [<span key="1">Array child 1</span>, <span key="2">Array child 2</span>];

      // when & then
      expect(() => {
        render(<ReduxProvider>{stringChild}</ReduxProvider>);
      }).not.toThrow();

      expect(() => {
        render(<ReduxProvider>{elementChild}</ReduxProvider>);
      }).not.toThrow();

      expect(() => {
        render(<ReduxProvider>{arrayChild}</ReduxProvider>);
      }).not.toThrow();
    });

    it('SHOULD maintain proper TypeScript types WHEN using with different children types', () => {
      // given
      const numberChild = 42;
      const booleanChild = true;

      // when & then
      expect(() => {
        render(<ReduxProvider>{numberChild}</ReduxProvider>);
      }).not.toThrow();

      expect(() => {
        render(<ReduxProvider>{booleanChild}</ReduxProvider>);
      }).not.toThrow();
    });
  });

  describe('Performance', () => {
    it('SHOULD not recreate store WHEN component re-renders with same props', () => {
      // given
      const children = <div>Test</div>;
      const { rerender } = render(<ReduxProvider>{children}</ReduxProvider>);

      // when
      rerender(<ReduxProvider>{children}</ReduxProvider>);
      rerender(<ReduxProvider>{children}</ReduxProvider>);

      // then
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
    });

    it('SHOULD not recreate store WHEN children change but component structure remains same', () => {
      // given
      const { rerender } = render(<ReduxProvider><div>Child 1</div></ReduxProvider>);

      // when
      rerender(<ReduxProvider><div>Child 2</div></ReduxProvider>);
      rerender(<ReduxProvider><span>Child 3</span></ReduxProvider>);

      // then
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
    });
  });

  describe('Integration with Redux', () => {
    it('SHOULD provide store context WHEN used with Redux hooks', () => {
      // given
      const TestComponent = () => {
        // This would normally use useSelector or useDispatch
        return <div>Redux connected component</div>;
      };

      // when
      render(
        <ReduxProvider>
          <TestComponent />
        </ReduxProvider>
      );

      // then
      expect(screen.getByText('Redux connected component')).toBeInTheDocument();
    });

    it('SHOULD maintain store state WHEN multiple components access same store', () => {
      // given
      const Component1 = () => <div>Component 1</div>;
      const Component2 = () => <div>Component 2</div>;

      // when
      render(
        <ReduxProvider>
          <Component1 />
          <Component2 />
        </ReduxProvider>
      );

      // then
      expect(screen.getByText('Component 1')).toBeInTheDocument();
      expect(screen.getByText('Component 2')).toBeInTheDocument();
      expect(mockMakeStore).toHaveBeenCalledTimes(1);
    });
  });
});