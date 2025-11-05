/**
 * Input Tests
 * Tests input components including Input, InputGroup, and input group accessories
 */

import React, {createRef} from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {Input, InputForGroup, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput,} from '../Input';

describe('Input Components', () => {
  describe('Input', () => {
    it('SHOULD render input element WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<Input />);

      const input = screen.getByRole('textbox');

      // then
      expect(input).toBeInTheDocument();
    
    });

    it('SHOULD use text type by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Input />);

      const input = container.querySelector('input');
      expect(input).toHaveAttribute('type', 'text');
    });

    it('SHOULD accept custom type WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Input type="email" />);

      const input = container.querySelector('input');
      expect(input).toHaveAttribute('type', 'email');
    });

    it('SHOULD apply medium size by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Input />);

      const input = container.querySelector('input');
      expect(input?.className).toContain('h-10');
      expect(input?.className).toContain('px-3');
    });

    it('SHOULD apply small size WHEN inputSize is sm WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Input inputSize="sm" />);

      const input = container.querySelector('input');
      expect(input?.className).toContain('h-8');
      expect(input?.className).toContain('px-2');
      expect(input?.className).toContain('text-xs');
    });

    it('SHOULD apply large size WHEN inputSize is lg WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Input inputSize="lg" />);

      const input = container.querySelector('input');
      expect(input?.className).toContain('h-12');
      expect(input?.className).toContain('px-4');
      expect(input?.className).toContain('text-base');
    });

    it('SHOULD apply error styles WHEN error is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Input error />);

      const input = container.querySelector('input');
      expect(input?.className).toContain('border-red-500');
      expect(input?.className).toContain('focus-visible:ring-red-500');
    });

    it('SHOULD apply error styles WHEN error is string WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Input error="Error message" />);

      const input = container.querySelector('input');
      expect(input?.className).toContain('border-red-500');
    });

    it('SHOULD not apply error styles WHEN error is false WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Input error={false} />);

      const input = container.querySelector('input');
      expect(input?.className).not.toContain('border-red-500');
    });

    it('SHOULD forward ref correctly WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const ref = createRef<HTMLInputElement>();

      render(<Input ref={ref

      // then
      // Add assertions here
    } />);

      expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });

    it('SHOULD have correct displayName WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(Input.displayName).toBe('Input');
    
    });

    it('SHOULD accept custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Input className="custom-input" />);

      const input = container.querySelector('input');
      expect(input).toHaveClass('custom-input');
    });

    it('SHOULD accept placeholder WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<Input placeholder="Enter text..." />);


      // then
      expect(screen.getByPlaceholderText('Enter text...')).toBeInTheDocument();
    
    });

    it('SHOULD accept disabled prop WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<Input disabled />);

      const input = screen.getByRole('textbox');

      // then
      expect(input).toBeDisabled();
    
    });

    it('SHOULD call onChange WHEN value changes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const handleChange = jest.fn();
      render(<Input onChange={handleChange

      // then
      // Add assertions here
    } />);

      const input = screen.getByRole('textbox');
      fireEvent.change(input, { target: { value: 'test' } });

      expect(handleChange).toHaveBeenCalledTimes(1);
    });
  });

  describe('InputGroup', () => {
    it('SHOULD render group container WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <InputGroup>
          <input type="text" />
        </InputGroup>
      );

      const group = container.firstChild as HTMLElement;
      expect(group.tagName).toBe('DIV');
    });

    it('SHOULD apply medium size by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<InputGroup><input /></InputGroup>);

      const group = container.firstChild as HTMLElement;
      expect(group.className).toContain('h-10');
    });

    it('SHOULD apply small size WHEN size is sm WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<InputGroup size="sm"><input /></InputGroup>);

      const group = container.firstChild as HTMLElement;
      expect(group.className).toContain('h-8');
    });

    it('SHOULD apply large size WHEN size is lg WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<InputGroup size="lg"><input /></InputGroup>);

      const group = container.firstChild as HTMLElement;
      expect(group.className).toContain('h-12');
    });

    it('SHOULD forward ref correctly WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const ref = createRef<HTMLDivElement>();

      render(<InputGroup ref={ref

      // then
      // Add assertions here
    }><input /></InputGroup>);

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('SHOULD have correct displayName WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(InputGroup.displayName).toBe('InputGroup');
    
    });

    it('SHOULD accept custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <InputGroup className="custom-group"><input /></InputGroup>
      );

      const group = container.firstChild as HTMLElement;
      expect(group).toHaveClass('custom-group');
    });
  });

  describe('InputGroupAddon', () => {
    it('SHOULD render addon div WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<InputGroupAddon>$</InputGroupAddon>);


      // then
      expect(screen.getByText('$')).toBeInTheDocument();
    
    });

    it('SHOULD apply addon styles WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(<InputGroupAddon>@</InputGroupAddon>);

      const addon = getByText('@');
      expect(addon.className).toContain('inline-flex');
      expect(addon.className).toContain('items-center');
      expect(addon.className).toContain('px-3');
      expect(addon.className).toContain('text-sm');
      expect(addon.className).toContain('bg-gray-50');
    });

    it('SHOULD forward ref correctly WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const ref = createRef<HTMLDivElement>();

      render(<InputGroupAddon ref={ref

      // then
      // Add assertions here
    }>Text</InputGroupAddon>);

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('SHOULD have correct displayName WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(InputGroupAddon.displayName).toBe('InputGroupAddon');
    
    });
  });

  describe('InputGroupButton', () => {
    it('SHOULD render button element WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<InputGroupButton>Click</InputGroupButton>);

      const button = screen.getByRole('button');

      // then
      expect(button).toBeInTheDocument();
    
    });

    it('SHOULD call onClick WHEN clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const handleClick = jest.fn();

      render(<InputGroupButton onClick={handleClick

      // then
      // Add assertions here
    }>Click</InputGroupButton>);

      const button = screen.getByRole('button');
      fireEvent.click(button);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('SHOULD apply button styles WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByRole

      // then
      // Add assertions here
     } = render(<InputGroupButton>Button</InputGroupButton>);

      const button = getByRole('button');
      expect(button.className).toContain('inline-flex');
      expect(button.className).toContain('items-center');
      expect(button.className).toContain('hover:bg-gray-100');
    });

    it('SHOULD forward ref correctly WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const ref = createRef<HTMLButtonElement>();

      render(<InputGroupButton ref={ref

      // then
      // Add assertions here
    }>Button</InputGroupButton>);

      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });

    it('SHOULD have correct displayName WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(InputGroupButton.displayName).toBe('InputGroupButton');
    
    });
  });

  describe('InputGroupInput', () => {
    it('SHOULD render input element WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<InputGroupInput />);

      const input = container.querySelector('input');
      expect(input).toBeInTheDocument();
    });

    it('SHOULD apply text type by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<InputGroupInput />);

      const input = container.querySelector('input');
      expect(input).toHaveAttribute('type', 'text');
    });

    it('SHOULD apply transparent background WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<InputGroupInput />);

      const input = container.querySelector('input');
      expect(input?.className).toContain('bg-transparent');
      expect(input?.className).toContain('flex-1');
      expect(input?.className).toContain('border-0');
    });

    it('SHOULD forward ref correctly WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const ref = createRef<HTMLInputElement>();

      render(<InputGroupInput ref={ref

      // then
      // Add assertions here
    } />);

      expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });

    it('SHOULD have correct displayName WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(InputGroupInput.displayName).toBe('InputGroupInput');
    
    });
  });

  describe('InputForGroup', () => {
    it('SHOULD render input element WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<InputForGroup />);

      const input = container.querySelector('input');
      expect(input).toBeInTheDocument();
    });

    it('SHOULD apply same styles as InputGroupInput WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<InputForGroup />);

      const input = container.querySelector('input');
      expect(input?.className).toContain('bg-transparent');
      expect(input?.className).toContain('flex-1');
      expect(input?.className).toContain('border-0');
    });

    it('SHOULD forward ref correctly WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const ref = createRef<HTMLInputElement>();

      render(<InputForGroup ref={ref

      // then
      // Add assertions here
    } />);

      expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });

    it('SHOULD have correct displayName WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(InputForGroup.displayName).toBe('InputForGroup');
    
    });
  });

  describe('InputGroup compound component', () => {
    it('SHOULD have Addon subcomponent WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(InputGroup.Addon).toBe(InputGroupAddon);
    
    });

    it('SHOULD have Button subcomponent WHEN condition is met', () => {
      
      // given
      // No setup required

      // when

      // then
expect(InputGroup.Button).toBe(InputGroupButton);
    
    });

    it('SHOULD work with compound pattern WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <InputGroup>
          <InputGroup.Addon>https://</InputGroup.Addon>
          <input type="text" placeholder="example.com" />
          <InputGroup.Button>Go</InputGroup.Button>
        </InputGroup>
      );


      // then
      expect(screen.getByText('https://')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('example.com')).toBeInTheDocument();
      expect(screen.getByText('Go')).toBeInTheDocument();
    
    });
  });

  describe('Complete input group example', () => {
    it('SHOULD render complete input group with all components WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const handleClick = jest.fn();

      render(
        <InputGroup size="lg">
          <InputGroupAddon>$</InputGroupAddon>
          <InputGroupInput placeholder="0.00" />
          <InputGroupButton onClick={handleClick

      // then
      // Add assertions here
    }>
            Convert
          </InputGroupButton>
        </InputGroup>
      );

      expect(screen.getByText('$')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('0.00')).toBeInTheDocument();

      const button = screen.getByText('Convert');
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalled();
    });
  });
});
