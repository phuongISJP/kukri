import React, {createRef} from 'react';
import {render, screen} from '@testing-library/react';
import {Panel} from '../Panel';

describe('Panel', () => {
  describe('Basic rendering', () => {
    it('SHOULD render children content WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Panel>
          <div>Panel Content</div>
        </Panel>
      );


      // then
      expect(screen.getByText('Panel Content')).toBeInTheDocument();
    
    });

    it('SHOULD render as div element WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel>Content</Panel>);

      const panel = container.firstChild as HTMLElement;
      expect(panel.tagName).toBe('DIV');
    });

    it('SHOULD apply base styles WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel>Content</Panel>);

      const panel = container.firstChild as HTMLElement;
      expect(panel.className).toContain('bg-white');
      expect(panel.className).toContain('rounded-lg');
      expect(panel.className).toContain('overflow-hidden');
    });
  });

  describe('Header prop', () => {
    it('SHOULD not render header WHEN header prop is not provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel>Content</Panel>);

      const header = container.querySelector('.border-b');
      expect(header).not.toBeInTheDocument();
    });

    it('SHOULD render string header as h3 WHEN header is string WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Panel header="Panel Title">
          <div>Content</div>
        </Panel>
      );

      const header = screen.getByText('Panel Title');

      // then
      expect(header.tagName).toBe('H3');
      expect(header.className).toContain('text-lg');
      expect(header.className).toContain('font-semibold');
      expect(header.className).toContain('text-gray-900');
    
    });

    it('SHOULD render custom header element WHEN header is ReactNode WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Panel header={<div data-testid="custom-header">Custom Header</div>

      // then
      // Add assertions here
    }>
          <div>Content</div>
        </Panel>
      );

      expect(screen.getByTestId('custom-header')).toBeInTheDocument();
      expect(screen.getByText('Custom Header')).toBeInTheDocument();
    });

    it('SHOULD apply header container styles WHEN header is provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Panel header="Title">Content</Panel>
      );

      const headerContainer = container.querySelector('.border-b.border-gray-200');
      expect(headerContainer).toBeInTheDocument();
      expect(headerContainer?.className).toContain('px-6');
      expect(headerContainer?.className).toContain('py-4');
      expect(headerContainer?.className).toContain('bg-gray-50/50');
    });
  });

  describe('Bordered prop', () => {
    it('SHOULD not apply border by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel>Content</Panel>);

      const panel = container.firstChild as HTMLElement;

      expect(panel.className).toContain('shadow-sm');
      expect(panel.className).toContain('border');
    });

    it('SHOULD apply border WHEN bordered is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel bordered>Content</Panel>);

      const panel = container.firstChild as HTMLElement;
      expect(panel.className).toContain('border');
      expect(panel.className).toContain('border-gray-200');
    });

    it('SHOULD not apply shadow-sm WHEN bordered is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel bordered>Content</Panel>);

      const panel = container.firstChild as HTMLElement;
      expect(panel.className).not.toContain('shadow-sm');
    });
  });

  describe('Shaded prop', () => {
    it('SHOULD not apply shadow-lg by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel>Content</Panel>);

      const panel = container.firstChild as HTMLElement;
      expect(panel.className).not.toContain('shadow-lg');
    });

    it('SHOULD apply shadow-lg WHEN shaded is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel shaded>Content</Panel>);

      const panel = container.firstChild as HTMLElement;
      expect(panel.className).toContain('shadow-lg');
    });

    it('SHOULD not apply shadow-sm WHEN shaded is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel shaded>Content</Panel>);

      const panel = container.firstChild as HTMLElement;
      expect(panel.className).not.toContain('shadow-sm');
    });

    it('SHOULD not apply border WHEN shaded is true but bordered is false WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel shaded>Content</Panel>);

      const panel = container.firstChild as HTMLElement;

      expect(panel.className).not.toContain('border-gray-200');
    });
  });

  describe('BodyFill prop', () => {
    it('SHOULD apply padding to body by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Panel><div data-testid="content">Content</div></Panel>
      );

      const content = screen.getByTestId('content');
      const body = content.parentElement as HTMLElement;
      expect(body.className).toContain('p-6');
    });

    it('SHOULD remove padding WHEN bodyFill is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Panel bodyFill><div data-testid="content">Content</div></Panel>
      );

      const content = screen.getByTestId('content');
      const body = content.parentElement as HTMLElement;
      expect(body.className).toContain('p-0');
      expect(body.className).not.toContain('p-6');
    });

    it('SHOULD apply top padding WHEN header exists and bodyFill is false WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Panel header="Title">
          <div data-testid="content">Content</div>
        </Panel>
      );

      const content = screen.getByTestId('content');
      const body = content.parentElement as HTMLElement;

      // then
      expect(body.className).toContain('p-6');
      expect(body.className).toContain('pt-4');
    
    });

    it('SHOULD not apply top padding WHEN bodyFill is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <Panel header="Title" bodyFill>
          <div data-testid="content">Content</div>
        </Panel>
      );

      const content = screen.getByTestId('content');
      const body = content.parentElement as HTMLElement;

      // then
      expect(body.className).toContain('p-0');
      expect(body.className).not.toContain('pt-4');
    
    });
  });

  describe('Custom className', () => {
    it('SHOULD accept and apply custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Panel className="custom-panel">Content</Panel>
      );

      const panel = container.firstChild as HTMLElement;
      expect(panel).toHaveClass('custom-panel');
    });

    it('SHOULD merge custom className with default classes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Panel className="my-class">Content</Panel>
      );

      const panel = container.firstChild as HTMLElement;
      expect(panel).toHaveClass('my-class');
      expect(panel.className).toContain('bg-white');
      expect(panel.className).toContain('rounded-lg');
    });
  });

  describe('Custom style', () => {
    it('SHOULD accept and apply custom style WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const customStyle = { margin: '2rem', padding: '1rem'

      // then
      // Add assertions here
     };
      const { container } = render(
        <Panel style={customStyle}>Content</Panel>
      );

      const panel = container.firstChild as HTMLElement;
      expect(panel).toHaveStyle(customStyle);
    });
  });

  describe('Ref forwarding', () => {
    it('SHOULD forward ref correctly WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const ref = createRef<HTMLDivElement>();

      render(<Panel ref={ref

      // then
      // Add assertions here
    }>Content</Panel>);

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('SHOULD allow ref access to DOM methods WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const ref = createRef<HTMLDivElement>();

      render(<Panel ref={ref

      // then
      // Add assertions here
    }>Content</Panel>);

      expect(ref.current?.querySelector).toBeDefined();
      expect(ref.current?.getAttribute).toBeDefined();
    });
  });

  describe('Display name', () => {
    it('SHOULD have correct displayName WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(Panel.displayName).toBe('Panel');
    
    });
  });

  describe('Combined props', () => {
    it('SHOULD handle all props together WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const ref = createRef<HTMLDivElement>();

      render(
        <Panel
          ref={ref

      // then
      // Add assertions here
    }
          header="Custom Header"
          bordered
          shaded
          bodyFill
          className="combined-panel"
          style={{ margin: '1rem' }}
        >
          Panel Content
        </Panel>
      );

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
      expect(screen.getByText('Custom Header')).toBeInTheDocument();
      expect(screen.getByText('Panel Content')).toBeInTheDocument();

      const panel = ref.current!;
      expect(panel).toHaveClass('combined-panel');
      expect(panel).toHaveStyle({ margin: '1rem' });
      expect(panel.className).toContain('border');
      expect(panel.className).toContain('shadow-lg');

      const body = panel.querySelector('.p-0');
      expect(body).toBeInTheDocument();
    });

    it('SHOULD work with minimal props WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Panel>Minimal</Panel>);

      expect(screen.getByText('Minimal')).toBeInTheDocument();
      expect(container.firstChild).toBeInTheDocument();
    });
  });
});
