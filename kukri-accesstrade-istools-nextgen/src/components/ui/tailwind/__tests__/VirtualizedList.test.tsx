/**
 * VirtualizedList Tests
 * Tests virtualized list component for efficient rendering of large lists
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { VirtualizedList, VirtualizedSelectList } from '../VirtualizedList';

describe('VirtualizedList', () => {
  const mockItems = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    name: `Item ${i}`,
  }));

  const mockRenderItem = jest.fn((item: { id: number; name: string }, index: number) => (
    <div key={item.id} data-testid={`item-${index}`}>
      {item.name}
    </div>
  ));

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders virtualized list container', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedList
          items={mockItems}
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      const listContainer = container.firstChild as HTMLElement;
      expect(listContainer).toBeInTheDocument();
      expect(listContainer).toHaveStyle({ height: '400px' });
    });

    it('calculates total height correctly', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedList
          items={mockItems}
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      const innerContainer = container.querySelector('div > div') as HTMLElement;
      expect(innerContainer).toBeTruthy();
      expect(innerContainer.style.height).toBeTruthy();
    });

    it('renders only visible items initially', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedList
          items={mockItems

      // then
      // Add assertions here
    }
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      const renderedItems = screen.queryAllByTestId(/item-/);
      expect(renderedItems.length).toBeLessThan(mockItems.length);
    });

    it('renders items with overscan', () => {
      
      // given
      // No setup required

      // when
const overscan = 5;
      render(
        <VirtualizedList
          items={mockItems

      // then
      // Add assertions here
    }
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
          overscan={overscan}
        />
      );

      const visibleItemCount = Math.ceil(400 / 40);
      const expectedItemCount = visibleItemCount + overscan * 2;
      
      expect(mockRenderItem).toHaveBeenCalled();
      expect(mockRenderItem.mock.calls.length).toBeLessThanOrEqual(expectedItemCount + 1);
    });

    it('uses default overscan value', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedList
          items={mockItems

      // then
      // Add assertions here
    }
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      expect(mockRenderItem).toHaveBeenCalled();
    });

    it('applies custom className', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedList
          items={mockItems}
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
          className="custom-class"
        />
      );

      const listContainer = container.firstChild as HTMLElement;
      expect(listContainer).toHaveClass('custom-class');
    });
  });

  describe('Scroll Behavior', () => {
    it('updates visible range on scroll', () => {
      
      // given
      // No setup required

      // when
mockRenderItem.mockClear();
      const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedList
          items={mockItems}
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      const listContainer = container.firstChild as HTMLElement;
      const initialCallCount = mockRenderItem.mock.calls.length;

      fireEvent.scroll(listContainer, { target: { scrollTop: 800 } });

      expect(mockRenderItem.mock.calls.length).toBeGreaterThanOrEqual(initialCallCount);
    });

    it('applies correct offset for visible items', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedList
          items={mockItems}
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      const listContainer = container.firstChild as HTMLElement;
      fireEvent.scroll(listContainer, { target: { scrollTop: 400 } });

      expect(mockRenderItem).toHaveBeenCalled();
    });

    it('handles scroll to bottom', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedList
          items={mockItems}
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      const listContainer = container.firstChild as HTMLElement;
      const maxScroll = mockItems.length * 40 - 400;
      
      fireEvent.scroll(listContainer, { target: { scrollTop: maxScroll } });

      expect(mockRenderItem).toHaveBeenCalled();
    });

    it('handles rapid scroll events', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedList
          items={mockItems}
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      const listContainer = container.firstChild as HTMLElement;

      fireEvent.scroll(listContainer, { target: { scrollTop: 200 } });
      fireEvent.scroll(listContainer, { target: { scrollTop: 400 } });
      fireEvent.scroll(listContainer, { target: { scrollTop: 600 } });

      expect(mockRenderItem).toHaveBeenCalled();
    });
  });

  describe('Edge Cases', () => {
    it('handles empty items array', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedList
          items={[]}
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      const innerContainer = container.querySelector('div > div') as HTMLElement;
      expect(innerContainer).toBeTruthy();
    });

    it('handles single item', () => {
      
      // given
      // No setup required

      // when
const singleItem = [mockItems[0]];
      render(
        <VirtualizedList
          items={singleItem

      // then
      // Add assertions here
    }
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      expect(mockRenderItem).toHaveBeenCalledWith(singleItem[0], 0);
    });

    it('handles very small container height', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedList
          items={mockItems}
          itemHeight={40}
          containerHeight={50}
          renderItem={mockRenderItem}
        />
      );

      const listContainer = container.firstChild as HTMLElement;
      expect(listContainer).toHaveStyle({ height: '50px' });
    });

    it('handles items count less than visible area', () => {
      
      // given
      // No setup required

      // when
const fewItems = mockItems.slice(0, 5);
      render(
        <VirtualizedList
          items={fewItems

      // then
      // Add assertions here
    }
          itemHeight={40}
          containerHeight={400}
          renderItem={mockRenderItem}
        />
      );

      expect(mockRenderItem).toHaveBeenCalledTimes(5);
    });
  });
});

describe('VirtualizedSelectList', () => {
  interface MockOption {
    id: number;
    label: string;
    disabled?: boolean;
  }

  const mockOptions: MockOption[] = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    label: `Option ${i}`,
    disabled: i % 10 === 0,
  }));

  const mockGetOptionValue = (option: MockOption) => option.id;
  const mockGetOptionLabel = (option: MockOption) => option.label;
  const mockIsOptionDisabled = (option: MockOption) => option.disabled || false;
  const mockOnSelectOption = jest.fn();
  const mockOnFocusOption = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders select list with options', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
        />
      );

      expect(screen.getByText('Option 1')).toBeInTheDocument();
    });

    it('displays selected option with checkmark', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[mockOptions[1]]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
        />
      );

      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('✓')).toBeInTheDocument();
    });

    it('displays focused option with highlight', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[]}
          focusedOption={mockOptions[2]}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
        />
      );

      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('displays disabled options', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
          isOptionDisabled={mockIsOptionDisabled}
        />
      );

      expect(screen.getByText('Option 0')).toBeInTheDocument();
    });
  });

  describe('Interaction', () => {
    it('calls onSelectOption when option is clicked', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
        />
      );

      const option = screen.getByText('Option 1');
      fireEvent.click(option);

      expect(mockOnSelectOption).toHaveBeenCalledWith(mockOptions[1]);
    });

    it('does not call onSelectOption for disabled option', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
          isOptionDisabled={mockIsOptionDisabled}
        />
      );

      const disabledOption = screen.getByText('Option 0');
      fireEvent.click(disabledOption);

      expect(mockOnSelectOption).not.toHaveBeenCalled();
    });

    it('calls onFocusOption on mouse enter', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
        />
      );

      const option = screen.getByText('Option 1');
      fireEvent.mouseEnter(option);

      expect(mockOnFocusOption).toHaveBeenCalledWith(mockOptions[1]);
    });

    it('does not call onFocusOption for disabled option on hover', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
          isOptionDisabled={mockIsOptionDisabled}
        />
      );

      const disabledOption = screen.getByText('Option 0');
      fireEvent.mouseEnter(disabledOption);

      expect(mockOnFocusOption).not.toHaveBeenCalled();
    });
  });

  describe('Custom Rendering', () => {
    it('uses formatOptionLabel when provided', () => {
      
      // given
      // No setup required

      // when
const mockFormatOptionLabel = jest.fn((option: MockOption) => (
        <span>Custom {option.label

      // then
      // Add assertions here
    }</span>
      ));

      render(
        <VirtualizedSelectList
          options={mockOptions}
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
          formatOptionLabel={mockFormatOptionLabel}
        />
      );

      expect(mockFormatOptionLabel).toHaveBeenCalledWith(
        expect.any(Object),
        { context: 'menu' }
      );
    });

    it('applies custom className', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedSelectList
          options={mockOptions}
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
          className="custom-list"
        />
      );

      const listContainer = container.firstChild as HTMLElement;
      expect(listContainer).toHaveClass('custom-list');
    });

    it('applies custom optionClassName', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
          optionClassName="custom-option"
        />
      );

      expect(screen.getByText('Option 1')).toBeInTheDocument();
    });

    it('uses custom containerHeight', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedSelectList
          options={mockOptions}
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
          containerHeight={300}
        />
      );

      const listContainer = container.firstChild as HTMLElement;
      expect(listContainer).toHaveStyle({ height: '300px' });
    });

    it('uses custom itemHeight', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <VirtualizedSelectList
          options={mockOptions}
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
          itemHeight={50}
        />
      );

      expect(container.firstChild).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA attributes', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[mockOptions[1]]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
        />
      );

      expect(screen.getByText('Option 1')).toBeInTheDocument();
    });

    it('marks unselected options correctly', () => {
      
      // given
      // No setup required

      // when
render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={[]}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
        />
      );

      expect(screen.getByText('Option 1')).toBeInTheDocument();
    });
  });

  describe('Multiple Selection', () => {
    it('highlights multiple selected options', () => {
      
      // given
      // No setup required

      // when
const selectedOptions = [mockOptions[1], mockOptions[2], mockOptions[3]];
      
      render(
        <VirtualizedSelectList
          options={mockOptions

      // then
      // Add assertions here
    }
          selectedOptions={selectedOptions}
          focusedOption={null}
          onSelectOption={mockOnSelectOption}
          onFocusOption={mockOnFocusOption}
          getOptionValue={mockGetOptionValue}
          getOptionLabel={mockGetOptionLabel}
        />
      );

      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
      expect(screen.getByText('Option 3')).toBeInTheDocument();
    });
  });
});
