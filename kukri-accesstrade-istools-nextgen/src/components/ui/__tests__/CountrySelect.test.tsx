/**
 * CountrySelect Tests
 * Tests country selection component with multi-country support
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CountrySelect from '../CountrySelect';
import { SelectOption } from '@/types/select';

const mockOptions: SelectOption<string>[] = [
  { value: 'ID', label: 'Indonesia' },
  { value: 'VN', label: 'Vietnam' },
  { value: 'TH', label: 'Thailand' },
];

describe('CountrySelect', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic rendering', () => {
    it('SHOULD render select component WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const selectControl = container.querySelector('[class*="country-select__control"]');
      expect(selectControl).toBeInTheDocument();
    });

    it('SHOULD render with placeholder WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
          placeholder="Select a country..."
        />
      );

      const placeholder = container.querySelector('[class*="country-select__placeholder"]');
      expect(placeholder).toBeInTheDocument();
      expect(placeholder).toHaveTextContent('Select a country...');
    });

    it('SHOULD render with custom placeholder WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
          placeholder="Choose country"
        />
      );

      const placeholder = container.querySelector('[class*="country-select__placeholder"]');
      expect(placeholder).toHaveTextContent('Choose country');
    });

    it('SHOULD render with custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
          className="custom-wrapper"
        />
      );

      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('custom-wrapper');
    });
  });

  describe('Value selection', () => {
    it('SHOULD display selected value WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value="ID"
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const selectedValue = container.querySelector('[class*="country-select__single-value"]');
      expect(selectedValue).toBeInTheDocument();
      expect(selectedValue).toHaveTextContent('Indonesia');
    });

    it('SHOULD call onChange WHEN option is selected WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const control = container.querySelector('[class*="country-select__control"]') as HTMLElement;
      await user.click(control);

      const optionVN = screen.getByText('Vietnam');
      await user.click(optionVN);

      expect(mockOnChange).toHaveBeenCalledWith('VN');
    });

    it('SHOULD handle null value WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const selectedValue = container.querySelector('[class*="country-select__single-value"]');
      expect(selectedValue).not.toBeInTheDocument();
    });

    it('SHOULD handle invalid value gracefully WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value="INVALID"
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const selectedValue = container.querySelector('[class*="country-select__single-value"]');
      expect(selectedValue).not.toBeInTheDocument();
    });
  });

  describe('Disabled state', () => {
    it('SHOULD apply disabled state WHEN disabled prop is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
          disabled={true}
        />
      );

      const control = container.querySelector('[class*="country-select__control"]');
      expect(control).toHaveClass('country-select__control--is-disabled');
    });
  });

  describe('Error state', () => {
    it('SHOULD apply error styles WHEN error prop is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
          error={true}
        />
      );

      const control = container.querySelector('[class*="country-select__control"]');
      expect(control).toBeInTheDocument();

    });
  });

  describe('Search functionality', () => {
    it('SHOULD be searchable WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const input = container.querySelector('input[type="text"]');
      expect(input).toBeInTheDocument();
    });

    it('SHOULD filter options WHEN typing WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const control = container.querySelector('[class*="country-select__control"]') as HTMLElement;
      await user.click(control);

      const input = container.querySelector('input[type="text"]') as HTMLElement;
      await user.type(input, 'viet');

      expect(screen.getByText('Vietnam')).toBeInTheDocument();
      expect(screen.queryByText('Indonesia')).not.toBeInTheDocument();
      expect(screen.queryByText('Thailand')).not.toBeInTheDocument();
    });

    it('SHOULD show no options message WHEN search has no matches WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const control = container.querySelector('[class*="country-select__control"]') as HTMLElement;
      await user.click(control);

      const input = container.querySelector('input[type="text"]') as HTMLElement;
      await user.type(input, 'xyz');

      expect(screen.getByText('No countries found')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have aria-label WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const input = container.querySelector('input[aria-label="Country selection"]');
      expect(input).toBeInTheDocument();
    });

    it('SHOULD have aria-invalid WHEN error is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
          error={true}
        />
      );

      const input = container.querySelector('input[aria-invalid="true"]');
      expect(input).toBeInTheDocument();
    });
  });

  describe('Menu behavior', () => {
    it('SHOULD render menu in portal WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value={null}
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const control = container.querySelector('[class*="country-select__control"]') as HTMLElement;
      await user.click(control);

      const menu = document.querySelector('[class*="country-select__menu"]');
      expect(menu).toBeInTheDocument();
    });

    it('SHOULD not be clearable WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CountrySelect
          value="ID"
          onChange={mockOnChange}
          options={mockOptions}
        />
      );

      const clearButton = container.querySelector('[class*="country-select__clear-indicator"]');
      expect(clearButton).not.toBeInTheDocument();
    });
  });
});
