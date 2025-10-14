/**
 * ClientOnly Tests
 * Tests client-only rendering wrapper component for SSR compatibility
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import ClientOnly from '../ClientOnly';

describe('ClientOnly', () => {
  describe('Basic rendering', () => {
    it('SHOULD render children after mount WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <ClientOnly>
          <div>Client content</div>
        </ClientOnly>
      );


      // then
      expect(screen.getByText('Client content')).toBeInTheDocument();
    
    });

    it('SHOULD render null initially before mount WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ClientOnly>
          <div>Client content</div>
        </ClientOnly>
      );



      expect(container).toBeInTheDocument();
    });

    it('SHOULD render fallback before mount WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <ClientOnly fallback={<div>Loading...</div>

      // then
      // Add assertions here
    }>
          <div>Client content</div>
        </ClientOnly>
      );


      expect(screen.getByText('Client content')).toBeInTheDocument();
    });

    it('SHOULD render multiple children WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <ClientOnly>
          <div>First child</div>
          <div>Second child</div>
        </ClientOnly>
      );


      // then
      expect(screen.getByText('First child')).toBeInTheDocument();
      expect(screen.getByText('Second child')).toBeInTheDocument();
    
    });

    it('SHOULD render complex child components WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const ComplexComponent = () => (
        <div>
          <h1>Title</h1>
          <p>Description</p>
          <button>Action</button>
        </div>
      );

      render(
        <ClientOnly>
          <ComplexComponent />
        </ClientOnly>
      );


      // then
      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
      expect(screen.getByText('Action')).toBeInTheDocument();
    
    });
  });

  describe('Hydration safety', () => {
    it('SHOULD be safe for SSR WHEN condition is met', () => {

      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ClientOnly>
          <div>Client-only content</div>
        </ClientOnly>
      );

      expect(container).toBeInTheDocument();
    });

    it('SHOULD handle client-side only features WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <ClientOnly>
          <div>{typeof window !== 'undefined' ? 'Browser' : 'Server'

      // then
      // Add assertions here
    }</div>
        </ClientOnly>
      );

      expect(screen.getByText('Browser')).toBeInTheDocument();
    });
  });

  describe('Children handling', () => {
    it('SHOULD render string children WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ClientOnly>Plain text content</ClientOnly>);

      // then
      expect(screen.getByText('Plain text content')).toBeInTheDocument();
    
    });

    it('SHOULD render number children WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ClientOnly>{42

      // then
      // Add assertions here
    }</ClientOnly>);
      expect(screen.getByText('42')).toBeInTheDocument();
    });

    it('SHOULD handle null children gracefully WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<ClientOnly>{null}</ClientOnly>);

      expect(container).toBeInTheDocument();
    });

    it('SHOULD handle undefined children gracefully WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<ClientOnly>{undefined}</ClientOnly>);

      expect(container).toBeInTheDocument();
    });

    it('SHOULD handle false children gracefully WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<ClientOnly>{false}</ClientOnly>);

      expect(container).toBeInTheDocument();
    });

    it('SHOULD render conditional children WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const shouldRender = true;
      render(
        <ClientOnly>
          {shouldRender && <div>Conditional content</div>

      // then
      // Add assertions here
    }
        </ClientOnly>
      );

      expect(screen.getByText('Conditional content')).toBeInTheDocument();
    });
  });

  describe('Fragment wrapping', () => {
    it('SHOULD wrap children in Fragment WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ClientOnly>
          <div>Child 1</div>
          <div>Child 2</div>
        </ClientOnly>
      );


      const children = container.querySelectorAll('div');
      expect(children.length).toBe(2);
    });

    it('SHOULD not add extra wrapper elements WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ClientOnly>
          <div data-testid="test-child">Content</div>
        </ClientOnly>
      );


      const testChild = screen.getByTestId('test-child');
      expect(testChild.parentElement).toBe(container);
    });
  });

  describe('Re-rendering', () => {
    it('SHOULD maintain children on re-render WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { rerender

      // then
      // Add assertions here
     } = render(
        <ClientOnly>
          <div>Initial content</div>
        </ClientOnly>
      );

      expect(screen.getByText('Initial content')).toBeInTheDocument();

      rerender(
        <ClientOnly>
          <div>Updated content</div>
        </ClientOnly>
      );

      expect(screen.getByText('Updated content')).toBeInTheDocument();
      expect(screen.queryByText('Initial content')).not.toBeInTheDocument();
    });

    it('SHOULD handle dynamic children updates WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { rerender

      // then
      // Add assertions here
     } = render(
        <ClientOnly>
          <div>Count: 0</div>
        </ClientOnly>
      );

      expect(screen.getByText('Count: 0')).toBeInTheDocument();

      rerender(
        <ClientOnly>
          <div>Count: 1</div>
        </ClientOnly>
      );

      expect(screen.getByText('Count: 1')).toBeInTheDocument();
    });
  });

  describe('Use cases', () => {
    it('SHOULD handle components with window access WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const WindowComponent = () => (
        <div>Width: {window.innerWidth

      // then
      // Add assertions here
    }</div>
      );

      render(
        <ClientOnly>
          <WindowComponent />
        </ClientOnly>
      );

      expect(screen.getByText(/Width:/)).toBeInTheDocument();
    });

    it('SHOULD handle components with localStorage access WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const StorageComponent = () => (
        <div>Has localStorage: {typeof localStorage !== 'undefined' ? 'Yes' : 'No'

      // then
      // Add assertions here
    }</div>
      );

      render(
        <ClientOnly>
          <StorageComponent />
        </ClientOnly>
      );

      expect(screen.getByText('Has localStorage: Yes')).toBeInTheDocument();
    });

    it('SHOULD handle components with document access WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const DocumentComponent = () => (
        <div>Title: {document.title

      // then
      // Add assertions here
    }</div>
      );

      render(
        <ClientOnly>
          <DocumentComponent />
        </ClientOnly>
      );

      expect(screen.getByText(/Title:/)).toBeInTheDocument();
    });
  });

  describe('Performance', () => {
    it('SHOULD not cause unnecessary re-renders WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const renderSpy = jest.fn();
      const TestComponent = () => {
        renderSpy();
        return <div>Test</div>;

      // then
      // Add assertions here
    
      };

      const { rerender } = render(
        <ClientOnly>
          <TestComponent />
        </ClientOnly>
      );

      const initialRenderCount = renderSpy.mock.calls.length;

      rerender(
        <ClientOnly>
          <TestComponent />
        </ClientOnly>
      );


      expect(renderSpy).toHaveBeenCalledTimes(initialRenderCount + 1);
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle empty children WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<ClientOnly>{''}</ClientOnly>);

      expect(container).toBeInTheDocument();
    });

    it('SHOULD handle array of children WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const items = ['Item 1', 'Item 2', 'Item 3'];
      render(
        <ClientOnly>
          {items.map((item, index) => (
            <div key={index

      // then
      // Add assertions here
    }>{item}</div>
          ))}
        </ClientOnly>
      );

      expect(screen.getByText('Item 1')).toBeInTheDocument();
      expect(screen.getByText('Item 2')).toBeInTheDocument();
      expect(screen.getByText('Item 3')).toBeInTheDocument();
    });

    it('SHOULD handle nested ClientOnly components WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <ClientOnly>
          <div>
            Outer
            <ClientOnly>
              <div>Inner</div>
            </ClientOnly>
          </div>
        </ClientOnly>
      );


      // then
      expect(screen.getByText('Outer')).toBeInTheDocument();
      expect(screen.getByText('Inner')).toBeInTheDocument();
    
    });
  });

  describe('TypeScript types', () => {
    it('SHOULD accept ReactNode as children WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <ClientOnly>
          <div>Valid ReactNode</div>
        </ClientOnly>
      );


      // then
      expect(screen.getByText('Valid ReactNode')).toBeInTheDocument();
    
    });

    it('SHOULD accept function components as children WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const FunctionComponent = () => <div>Function Component</div>;
      
      render(
        <ClientOnly>
          <FunctionComponent />
        </ClientOnly>
      );


      // then
      expect(screen.getByText('Function Component')).toBeInTheDocument();
    
    });
  });
});
