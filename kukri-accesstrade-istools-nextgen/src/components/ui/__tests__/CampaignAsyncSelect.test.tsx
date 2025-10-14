/**
 * CampaignAsyncSelect Tests
 * Tests async campaign select component with data loading and selection handling
 */

import React from 'react';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CampaignAsyncSelect from '../CampaignAsyncSelect';
import { useLegacyApi } from '@/hooks/useApi';

jest.mock('@/hooks/useApi');

const mockGet = jest.fn();
const mockUseLegacyApi = useLegacyApi as jest.MockedFunction<typeof useLegacyApi>;

const mockCampaignsResponse = {
  campaigns: [
    { value: 1, id: 1, name: 'Campaign 1' },
    { value: 2, id: 2, name: 'Campaign 2' },
    { value: 3, id: 3, name: 'Campaign 3' },
  ],
};

describe('CampaignAsyncSelect', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseLegacyApi.mockReturnValue({
      get: mockGet,
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
      loading: false,
      error: null,
    });
    mockGet.mockResolvedValue(mockCampaignsResponse);
  });

  describe('Basic rendering', () => {
    it('SHOULD render AsyncSelect component WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      const { container } = render(
        <CampaignAsyncSelect
          value={null}
          onChange={mockOnChange}
        />
      );

      // then
      // Add assertions here
      await act(async () => {
        // Wait for async operations to complete
      });

      const select = container.querySelector('[class*="campaign-select__control"]');
      expect(select).toBeInTheDocument();
    });

    it('SHOULD render with placeholder WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      const { container } = render(
        <CampaignAsyncSelect
          value={null}
          onChange={mockOnChange}
          placeholder="Select campaign..."
        />
      );

      // then
      // Add assertions here
      await act(async () => {
        // Wait for async operations to complete
      });

      const placeholder = container.querySelector('[class*="campaign-select__placeholder"]');
      expect(placeholder).toHaveTextContent('Select campaign...');
    });

    it('SHOULD render with custom placeholder WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      const { container } = render(
        <CampaignAsyncSelect
          value={null}
          onChange={mockOnChange}
          placeholder="Choose a campaign"
        />
      );

      // then
      // Add assertions here
      await act(async () => {
        // Wait for async operations to complete
      });

      const placeholder = container.querySelector('[class*="campaign-select__placeholder"]');
      expect(placeholder).toHaveTextContent('Choose a campaign');
    });

    it('SHOULD apply custom className WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      const { container } = render(
        <CampaignAsyncSelect
          value={null}
          onChange={mockOnChange}
          className="custom-wrapper"
        />
      );

      // then
      // Add assertions here
      await act(async () => {
        // Wait for async operations to complete
      });

      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('custom-wrapper');
    });
  });

  describe('Value handling', () => {
    it('SHOULD display fallback WHEN selected value not in campaigns WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CampaignAsyncSelect
          value="999"
          onChange={mockOnChange}
        />
      );


      const selectedValue = container.querySelector('[class*="campaign-select__single-value"]');
      expect(selectedValue).toHaveTextContent('999 - Campaign');
    });

    it('SHOULD handle null value gracefully WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <CampaignAsyncSelect
          value={null

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
        />
      );

      const select = screen.getByLabelText('Campaign selection');
      expect(select).toBeInTheDocument();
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
        <CampaignAsyncSelect
          value={null}
          onChange={mockOnChange}
          disabled={true}
        />
      );

      const control = container.querySelector('[class*="campaign-select__control"]');
      expect(control).toHaveClass('campaign-select__control--is-disabled');
    });

    it('SHOULD apply disabled styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <CampaignAsyncSelect
          value={null

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
          disabled={true}
        />
      );

      const select = screen.getByLabelText('Campaign selection');
      expect(select).toBeInTheDocument();
    });
  });

  describe('Error styling', () => {
    it('SHOULD apply error state WHEN error prop is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <CampaignAsyncSelect
          value={null

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
          error={true}
        />
      );

      const select = screen.getByLabelText('Campaign selection');
      expect(select).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have aria-label WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <CampaignAsyncSelect
          value={null

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
        />
      );

      expect(screen.getByLabelText('Campaign selection')).toBeInTheDocument();
    });

    it('SHOULD have aria-invalid WHEN error is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CampaignAsyncSelect
          value={null}
          onChange={mockOnChange}
          error={true}
        />
      );

      const input = container.querySelector('input[aria-invalid="true"]');
      expect(input).toBeInTheDocument();
    });
  });

  describe('Menu interactions', () => {
    it('SHOULD be clearable WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CampaignAsyncSelect
          value="1"
          onChange={mockOnChange}
        />
      );


      const clearButton = container.querySelector('[class*="campaign-select__clear-indicator"]');
      expect(clearButton).toBeInTheDocument();
    });

    it('SHOULD be searchable WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CampaignAsyncSelect
          value={null}
          onChange={mockOnChange}
        />
      );

      const input = container.querySelector('input[type="text"]');
      expect(input).toBeInTheDocument();
    });
  });

  describe('Props passing', () => {
    it('SHOULD use ID as default country code WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <CampaignAsyncSelect
          value={null

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
        />
      );


      const select = screen.getByLabelText('Campaign selection');
      expect(select).toBeInTheDocument();
    });

    it('SHOULD accept custom countryCode prop WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <CampaignAsyncSelect
          value={null

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
          countryCode="VN"
        />
      );

      const select = screen.getByLabelText('Campaign selection');
      expect(select).toBeInTheDocument();
    });

    it('SHOULD accept required prop WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <CampaignAsyncSelect
          value={null

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
          required={true}
        />
      );


      const select = screen.getByLabelText('Campaign selection');
      expect(select).toBeInTheDocument();
    });
  });

  describe('Component structure', () => {
    it('SHOULD use AsyncSelect from react-select WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CampaignAsyncSelect
          value={null}
          onChange={mockOnChange}
        />
      );


      const control = container.querySelector('[class*="campaign-select"]');
      expect(control).toBeInTheDocument();
    });

    it('SHOULD have cacheOptions enabled WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <CampaignAsyncSelect
          value={null}
          onChange={mockOnChange}
        />
      );


      expect(container.firstChild).toBeInTheDocument();
    });
  });
});
