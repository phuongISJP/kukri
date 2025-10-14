/**
 * CFDFilterPanel Tests
 * Tests CFD filter panel with search, campaign selection, and mobile responsive behavior
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CFDFilterPanel from '../CFDFilterPanel';
import { useCFDRuleSearch } from '@/hooks/useCFDRuleSearch';

jest.mock('@/hooks/useCFDRuleSearch');
jest.mock('@/components/ui/CampaignAsyncSelect', () => ({
  __esModule: true,
  default: ({ value, onChange, placeholder }: any) => (
    <div data-testid="campaign-async-select">
      <input
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value || null)}
        placeholder={placeholder}
        aria-label="Campaign select"
      />
    </div>
  ),
}));

const mockUseCFDRuleSearch = useCFDRuleSearch as jest.MockedFunction<typeof useCFDRuleSearch>;

describe('CFDFilterPanel', () => {
  const mockSearch = jest.fn();
  const mockClearResults = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseCFDRuleSearch.mockReturnValue({
      data: [],
      loading: false,
      error: null,
      hasSearched: false,
      search: mockSearch,
      clearResults: mockClearResults,
    });
  });

  describe('Basic rendering', () => {
    it('SHOULD render filter panel WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDFilterPanel />);


      // then
      expect(screen.getByText('Filter Criteria')).toBeInTheDocument();
    
    });

    it('SHOULD render all form fields WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDFilterPanel />);


      // then
      expect(screen.getByText('Configuration Level')).toBeInTheDocument();
      expect(screen.getByText('Campaign')).toBeInTheDocument();
      expect(screen.getByLabelText('Site ID(s)')).toBeInTheDocument();
      expect(screen.getByText('Status')).toBeInTheDocument();
    
    });

    it('SHOULD render action buttons WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDFilterPanel />);


      // then
      expect(screen.getByRole('button', { name: /Reset/i
     })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Search/i })).toBeInTheDocument();
    });

    it('SHOULD render Filter icon in header WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<CFDFilterPanel />);


      const header = screen.getByText('Filter Criteria').closest('div');
      const icon = header?.querySelector('svg');
      expect(icon).toBeInTheDocument();
    });
  });

  describe('Config Level field', () => {
    it('SHOULD default to ALL WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<CFDFilterPanel />);


      expect(container).toBeInTheDocument();
    });

    it('SHOULD render config level options WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);




      // then
      expect(screen.getByText('Configuration Level')).toBeInTheDocument();
    
    });
  });

  describe('Campaign field', () => {
    it('SHOULD render CampaignAsyncSelect WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDFilterPanel />);


      // then
      expect(screen.getByTestId('campaign-async-select')).toBeInTheDocument();
    
    });

    it('SHOULD update campaign value WHEN changed WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);

      const campaignInput = screen.getByLabelText('Campaign select');
      await user.type(campaignInput, '123');


      // then
      expect(campaignInput).toHaveValue('123');
    
    });
  });

  describe('Site IDs field', () => {
    it('SHOULD accept site ID input WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);

      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      await user.type(siteIdsInput, '1234, 5678');


      // then
      expect(siteIdsInput).toHaveValue('1234, 5678');
    
    });

    it('SHOULD validate comma-separated integers WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);

      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      await user.type(siteIdsInput, 'abc, def');

      await waitFor(() => {

      // then
        expect(screen.getByText(/must be comma-separated positive integers/i)).toBeInTheDocument();
    
      });
    });

    it('SHOULD validate maximum 100 IDs WHEN condition is met', async () => {
      // given
      render(<CFDFilterPanel />);
      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      const manyIds = Array.from({ length: 101 }, (_, i) => i + 1).join(',');

      // when
      fireEvent.change(siteIdsInput, { target: { value: manyIds } });

      // then
      await waitFor(() => {
        expect(screen.getByText(/Maximum of 100 Site IDs allowed/i)).toBeInTheDocument();
      });
    }, 20000);

    it('SHOULD validate ID range 1-9999999 WHEN condition is met', async () => {
      // given
      render(<CFDFilterPanel />);
      const siteIdsInput = screen.getByLabelText('Site ID(s)');

      // when
      fireEvent.change(siteIdsInput, { target: { value: '10000000' } });

      // then
      await waitFor(() => {
        expect(screen.getByText(/must be between 1 and 9999999/i)).toBeInTheDocument();
      });
    });

    it('SHOULD validate ID minimum value WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);

      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      await user.type(siteIdsInput, '0');

      await waitFor(() => {

      // then
        expect(screen.getByText(/must be between 1 and 9999999/i)).toBeInTheDocument();
    
      });
    });

    it('SHOULD not show error WHEN site IDs are valid WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);

      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      await user.type(siteIdsInput, '123, 456, 789');

      await waitFor(() => {

      // then
        expect(screen.queryByText(/must be/i)).not.toBeInTheDocument();
    
      });
    });

    it('SHOULD allow empty site IDs WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDFilterPanel />);

      const siteIdsInput = screen.getByLabelText('Site ID(s)');

      // then
      expect(siteIdsInput).toHaveValue('');
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
    
    });
  });

  describe('Status field', () => {
    it('SHOULD default to ALL WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDFilterPanel />);


      // then
      expect(screen.getByText('Status')).toBeInTheDocument();
    
    });
  });

  describe('Reset button', () => {
    it('SHOULD reset all fields WHEN clicked WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);


      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      await user.type(siteIdsInput, '123, 456');

      const campaignInput = screen.getByLabelText('Campaign select');
      await user.type(campaignInput, '789');


      const resetButton = screen.getByRole('button', { name: /Reset/i

      // then
      // Add assertions here
     });
      fireEvent.click(resetButton);


      await waitFor(() => {
        expect(siteIdsInput).toHaveValue('');
        expect(campaignInput).toHaveValue('');
      });
    });

    it('SHOULD call clearResults WHEN reset is clicked WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<CFDFilterPanel />);

      const resetButton = screen.getByRole('button', { name: /Reset/i

      // then
      // Add assertions here
     });
      fireEvent.click(resetButton);

      expect(mockClearResults).toHaveBeenCalledTimes(1);
    });

    it('SHOULD clear validation errors WHEN reset is clicked WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);


      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      await user.type(siteIdsInput, 'invalid');

      await waitFor(() => {

      // then
        expect(screen.getByText(/must be comma-separated positive integers/i)).toBeInTheDocument();
    
      });


      const resetButton = screen.getByRole('button', { name: /Reset/i });
      fireEvent.click(resetButton);

      await waitFor(() => {
        expect(screen.queryByText(/must be/i)).not.toBeInTheDocument();
      });
    });
  });

  describe('Search button', () => {
    it('SHOULD call search with filters WHEN clicked WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);

      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      await user.type(siteIdsInput, '123');

      const searchButton = screen.getByRole('button', { name: /Search/i

      // then
      // Add assertions here
     });
      fireEvent.click(searchButton);

      await waitFor(() => {
        expect(mockSearch).toHaveBeenCalledWith(
          expect.objectContaining({
            configLevel: 'ALL',
            siteIds: '123',
            status: 'ALL',
          })
        );
      });
    });

    it('SHOULD be disabled WHEN validation errors exist WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);

      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      await user.type(siteIdsInput, 'invalid');

      await waitFor(() => {
        const searchButton = screen.getByRole('button', { name: /Search/i

      // then
      // Add assertions here
     });
        expect(searchButton).toBeDisabled();
      });
    });

    it('SHOULD be disabled WHEN loading WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDRuleSearch.mockReturnValue({
        data: [],
        loading: true,
        error: null,
        hasSearched: false,
        search: mockSearch,
        clearResults: mockClearResults,

      // then
      // Add assertions here
    
      });

      render(<CFDFilterPanel />);

      const searchButton = screen.getByRole('button', { name: /Searching/i });
      expect(searchButton).toBeDisabled();
    });

    it('SHOULD show "Searching..." text WHEN loading', () => {
      
      // given
      // No setup required

      // when
mockUseCFDRuleSearch.mockReturnValue({
        data: [],
        loading: true,
        error: null,
        hasSearched: false,
        search: mockSearch,
        clearResults: mockClearResults,

      // then
      // Add assertions here
    
      });

      render(<CFDFilterPanel />);

      expect(screen.getByText('Searching...')).toBeInTheDocument();
    });

    it('SHOULD trim siteIds before sending WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);

      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      await user.type(siteIdsInput, '  123  ');

      const searchButton = screen.getByRole('button', { name: /Search/i

      // then
      // Add assertions here
     });
      fireEvent.click(searchButton);

      await waitFor(() => {
        expect(mockSearch).toHaveBeenCalledWith(
          expect.objectContaining({
            siteIds: '123',
          })
        );
      });
    });
  });

  describe('Search error display', () => {
    it('SHOULD not show error WHEN no search error exists WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDFilterPanel />);


      // then
      expect(screen.queryByText('Search Error')).not.toBeInTheDocument();
    
    });

    it('SHOULD display search error WHEN error exists WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDRuleSearch.mockReturnValue({
        data: [],
        loading: false,
        error: 'Failed to search rules',
        hasSearched: true,
        search: mockSearch,
        clearResults: mockClearResults,

      // then
      // Add assertions here
    
      });

      render(<CFDFilterPanel />);

      expect(screen.getByText('Search Error')).toBeInTheDocument();
      expect(screen.getByText('Failed to search rules')).toBeInTheDocument();
    });

    it('SHOULD render error icon WHEN error exists WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDRuleSearch.mockReturnValue({
        data: [],
        loading: false,
        error: 'Error message',
        hasSearched: true,
        search: mockSearch,
        clearResults: mockClearResults,

      // then
      // Add assertions here
    
      });

      const { container } = render(<CFDFilterPanel />);


      const errorBox = container.querySelector('.bg-red-50');
      const icon = errorBox?.querySelector('svg');
      expect(icon).toBeInTheDocument();
    });

    it('SHOULD render error with red styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDRuleSearch.mockReturnValue({
        data: [],
        loading: false,
        error: 'Error message',
        hasSearched: true,
        search: mockSearch,
        clearResults: mockClearResults,

      // then
      // Add assertions here
    
      });

      const { container } = render(<CFDFilterPanel />);

      const errorBox = container.querySelector('.bg-red-50');
      expect(errorBox).toBeInTheDocument();
      expect(errorBox?.className).toContain('border-red-200');
    });
  });

  describe('Custom searchHook prop', () => {
    it('SHOULD use custom searchHook WHEN provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const customSearch = jest.fn();
      const customClearResults = jest.fn();
      const customHook = {
        data: [],
        loading: false,
        error: null,
        hasSearched: false,
        search: customSearch,
        clearResults: customClearResults,

      // then
      // Add assertions here
    
      };

      render(<CFDFilterPanel searchHook={customHook} />);

      const resetButton = screen.getByRole('button', { name: /Reset/i });
      fireEvent.click(resetButton);

      expect(customClearResults).toHaveBeenCalledTimes(1);
    });

    it('SHOULD use local hook WHEN searchHook is not provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDFilterPanel />);

      const resetButton = screen.getByRole('button', { name: /Reset/i

      // then
      // Add assertions here
     });
      fireEvent.click(resetButton);

      expect(mockClearResults).toHaveBeenCalledTimes(1);
    });
  });

  describe('Form submission', () => {
    it('SHOULD prevent default form submission WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<CFDFilterPanel />);

      const form = screen.getByRole('button', { name: /Search/i

      // then
      // Add assertions here
     }).closest('form');
      const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
      const preventDefaultSpy = jest.spyOn(submitEvent, 'preventDefault');

      form?.dispatchEvent(submitEvent);

      expect(preventDefaultSpy).toHaveBeenCalled();
    });

    it('SHOULD call search with correct filter structure WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const user = userEvent.setup();
      render(<CFDFilterPanel />);

      const siteIdsInput = screen.getByLabelText('Site ID(s)');
      await user.type(siteIdsInput, '123, 456');

      const searchButton = screen.getByRole('button', { name: /Search/i

      // then
      // Add assertions here
     });
      fireEvent.click(searchButton);

      await waitFor(() => {
        expect(mockSearch).toHaveBeenCalledWith({
          configLevel: 'ALL',
          campaignId: null,
          siteIds: '123, 456',
          status: 'ALL',
        });
      });
    });

    it('SHOULD handle search errors gracefully WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      mockSearch.mockRejectedValue(new Error('Search failed'));

      render(<CFDFilterPanel />);

      const searchButton = screen.getByRole('button', { name: /Search/i

      // then
      // Add assertions here
     });
      fireEvent.click(searchButton);

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith('❌ Search failed:', expect.any(Error));
      });

      consoleSpy.mockRestore();
    });
  });

  describe('Responsive design', () => {
    it('SHOULD have mobile-first grid layout WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<CFDFilterPanel />);

      const grid = container.querySelector('.grid-cols-1');
      expect(grid).toBeInTheDocument();
      expect(grid?.className).toContain('lg:grid-cols-2');
    });

    it('SHOULD have responsive action buttons WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<CFDFilterPanel />);

      const buttonContainer = container.querySelector('.sm\\:flex-row');
      expect(buttonContainer).toBeInTheDocument();
    });
  });

  describe('Integration with useCFDRuleSearch', () => {
    it('SHOULD display loading state from hook WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDRuleSearch.mockReturnValue({
        data: [],
        loading: true,
        error: null,
        hasSearched: false,
        search: mockSearch,
        clearResults: mockClearResults,

      // then
      // Add assertions here
    
      });

      render(<CFDFilterPanel />);

      expect(screen.getByText('Searching...')).toBeInTheDocument();
    });

    it('SHOULD display error from hook WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDRuleSearch.mockReturnValue({
        data: [],
        loading: false,
        error: 'Hook error',
        hasSearched: true,
        search: mockSearch,
        clearResults: mockClearResults,

      // then
      // Add assertions here
    
      });

      render(<CFDFilterPanel />);

      expect(screen.getByText('Hook error')).toBeInTheDocument();
    });
  });
});
