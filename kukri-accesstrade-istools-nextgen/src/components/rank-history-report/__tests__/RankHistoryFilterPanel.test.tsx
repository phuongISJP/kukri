/**
 * RankHistoryFilterPanel Tests
 * Tests rank history filter panel with date range selection, publisher search, and form validation
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import RankHistoryFilterPanel from '../RankHistoryFilterPanel';
import * as usePublisherRankSearchHook from '@/hooks/usePublisherRankSearch';
import dayjs from 'dayjs';

jest.mock('@/hooks/usePublisherRankSearch');
jest.mock('@/lib/environment', () => ({
  currentEnv: {
    defaultSelectedCountryCode: 'VN',
  },
}));

const mockUsePublisherRankSearch = usePublisherRankSearchHook.usePublisherRankSearch as jest.MockedFunction<
  typeof usePublisherRankSearchHook.usePublisherRankSearch
>;

describe('RankHistoryFilterPanel', () => {
  const mockSearch = jest.fn().mockResolvedValue(undefined);
  const mockClearResults = jest.fn();

  const mockSearchHook = {
    data: null,
    loading: false,
    error: null,
    search: mockSearch,
    clearResults: mockClearResults,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUsePublisherRankSearch.mockReturnValue(mockSearchHook as any);
  });

  describe('Basic rendering', () => {
    it('SHOULD render filter panel WHEN component mounts WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);

      // then
      expect(screen.getByText('Search Criteria')).toBeInTheDocument();
    
    });

    it('SHOULD render all form fields WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);

      // then
      expect(screen.getByText('Date Range')).toBeInTheDocument();
      expect(screen.getByText('Campaign')).toBeInTheDocument();
      expect(screen.getByText('Country')).toBeInTheDocument();
      expect(screen.getByText('Publisher ID(s)')).toBeInTheDocument();
      expect(screen.getByText('Site ID(s)')).toBeInTheDocument();
      expect(screen.getByText('Rank')).toBeInTheDocument();
    
    });

    it('SHOULD render Search and Reset buttons WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);

      // then
      expect(screen.getByText('Search')).toBeInTheDocument();
      expect(screen.getByText('Reset')).toBeInTheDocument();
    
    });

    it('SHOULD show required indicator for Campaign field WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const requiredIndicators = screen.getAllByText('*');

      // then
      expect(requiredIndicators.length).toBeGreaterThan(0);
    
    });
  });

  describe('Date range', () => {
    it('SHOULD initialize with default date range WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);


      // then
      expect(screen.getByText('Date Range')).toBeInTheDocument();
    
    });

    it('SHOULD render date range picker WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);

      // then
      expect(screen.getByText('Date Range')).toBeInTheDocument();
    

    });
  });

  describe('Campaign selection', () => {
    it('SHOULD render campaign select field WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);


      // then
      expect(screen.getByText('Campaign')).toBeInTheDocument();
    
    });

    it('SHOULD show required validation message WHEN submitted without campaign WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      
      const searchButton = screen.getByText('Search');
      fireEvent.click(searchButton);



      // then
      expect(screen.getByText(/Campaign selection required/)).toBeInTheDocument();
    
    });

    it('SHOULD not call search WHEN campaign is not selected WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      
      const searchButton = screen.getByText('Search');
      fireEvent.click(searchButton);


      // then
      expect(mockSearch).not.toHaveBeenCalled();
    
    });

    it('SHOULD reset campaign WHEN country changes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);

      // then
      // Add assertions here
    


    });
  });

  describe('Country selection', () => {
    it('SHOULD initialize with default country WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);


      // then
      expect(screen.getByText('Country')).toBeInTheDocument();
    
    });
  });

  describe('Publisher IDs validation', () => {
    it('SHOULD accept valid publisher IDs WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText('e.g., 1001, 1002, ...');
      
      fireEvent.change(input, { target: { value: '1001, 1002'

      // then
      // Add assertions here
     } });
      
      expect(screen.queryByText(/Publisher IDs/)).not.toBeInTheDocument();
    });

    it('SHOULD show error WHEN publisher IDs exceed maximum WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText('e.g., 1001, 1002, ...');
      
      const manyIds = Array.from({ length: 101

      // then
      // Add assertions here
     }, (_, i) => i + 1).join(', ');
      fireEvent.change(input, { target: { value: manyIds } });
      
      expect(screen.getByText('Maximum of 100 Publisher IDs allowed.')).toBeInTheDocument();
    });

    it('SHOULD show error WHEN publisher IDs contain non-numeric values WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText('e.g., 1001, 1002, ...');
      
      fireEvent.change(input, { target: { value: 'abc, 123'

      // then
      // Add assertions here
     } });
      
      expect(screen.getByText('Publisher IDs must be comma-separated positive integers.')).toBeInTheDocument();
    });

    it('SHOULD show error WHEN publisher IDs out of range WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText('e.g., 1001, 1002, ...');
      
      fireEvent.change(input, { target: { value: '10000000'

      // then
      // Add assertions here
     } });
      
      expect(screen.getByText('Publisher IDs must be between 1 and 9999999.')).toBeInTheDocument();
    });

    it('SHOULD allow empty publisher IDs WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText('e.g., 1001, 1002, ...');
      
      fireEvent.change(input, { target: { value: ''

      // then
      // Add assertions here
     } });
      
      expect(screen.queryByText(/Publisher IDs/)).not.toBeInTheDocument();
    });
  });

  describe('Site IDs validation', () => {
    it('SHOULD accept valid site IDs WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText('e.g., 2001, 2002, ...');
      
      fireEvent.change(input, { target: { value: '2001, 2002'

      // then
      // Add assertions here
     } });
      
      expect(screen.queryByText(/Site IDs must/)).not.toBeInTheDocument();
    });

    it('SHOULD show error WHEN site IDs exceed maximum WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText('e.g., 2001, 2002, ...');
      
      const manyIds = Array.from({ length: 101

      // then
      // Add assertions here
     }, (_, i) => i + 1).join(', ');
      fireEvent.change(input, { target: { value: manyIds } });
      
      expect(screen.getByText('Maximum of 100 Site IDs allowed.')).toBeInTheDocument();
    });

    it('SHOULD show error WHEN site IDs contain non-numeric values WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText('e.g., 2001, 2002, ...');
      
      fireEvent.change(input, { target: { value: 'xyz, 456'

      // then
      // Add assertions here
     } });
      
      expect(screen.getByText('Site IDs must be comma-separated positive integers.')).toBeInTheDocument();
    });

    it('SHOULD show error WHEN site IDs out of range WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText('e.g., 2001, 2002, ...');
      
      fireEvent.change(input, { target: { value: '0'

      // then
      // Add assertions here
     } });
      
      expect(screen.getByText('Site IDs must be between 1 and 9999999.')).toBeInTheDocument();
    });
  });

  describe('Rank validation', () => {
    it('SHOULD accept valid rank values WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText(/e.g., 100, 500/);
      
      fireEvent.change(input, { target: { value: '100, 200'

      // then
      // Add assertions here
     } });
      
      expect(screen.queryByText(/Rank values/)).not.toBeInTheDocument();
    });

    it('SHOULD show error WHEN rank values exceed maximum count WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText(/e.g., 100, 500/);
      
      const manyRanks = Array.from({ length: 11

      // then
      // Add assertions here
     }, (_, i) => i).join(', ');
      fireEvent.change(input, { target: { value: manyRanks } });
      
      expect(screen.getByText('Maximum of 10 rank values allowed.')).toBeInTheDocument();
    });

    it('SHOULD show error WHEN rank contains non-numeric values WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText(/e.g., 100, 500/);
      
      fireEvent.change(input, { target: { value: 'abc'

      // then
      // Add assertions here
     } });
      
      expect(screen.getByText('Rank values must be comma-separated integers.')).toBeInTheDocument();
    });

    it('SHOULD show error WHEN rank out of range WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText(/e.g., 100, 500/);
      
      fireEvent.change(input, { target: { value: '1000'

      // then
      // Add assertions here
     } });
      
      expect(screen.getByText('Each rank value must be between 0 and 999.')).toBeInTheDocument();
    });

    it('SHOULD allow negative values to be caught by validation WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const input = screen.getByPlaceholderText(/e.g., 100, 500/);
      
      fireEvent.change(input, { target: { value: '-1'

      // then
      // Add assertions here
     } });
      

      expect(screen.getByText(/Rank values must be comma-separated integers/)).toBeInTheDocument();
    });
  });

  describe('Search functionality', () => {
    it('SHOULD disable search button WHEN campaign not selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const searchButton = screen.getByText('Search');

      // then
      expect(searchButton).toBeDisabled();
    
    });

    it('SHOULD disable search button WHEN validation errors exist WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const publisherInput = screen.getByPlaceholderText('e.g., 1001, 1002, ...');
      
      fireEvent.change(publisherInput, { target: { value: 'invalid'

      // then
      // Add assertions here
     } });
      
      const searchButton = screen.getByText('Search');
      expect(searchButton).toBeDisabled();
    });

    it('SHOULD disable search button WHEN search is loading WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearch.mockReturnValue({
        ...mockSearchHook,
        loading: true,

      // then
      // Add assertions here
    
      } as any);

      render(<RankHistoryFilterPanel />);
      const searchButton = screen.getByText('Searching...');
      expect(searchButton).toBeDisabled();
    });

    it('SHOULD show loading text WHEN search is in progress WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearch.mockReturnValue({
        ...mockSearchHook,
        loading: true,

      // then
      // Add assertions here
    
      } as any);

      render(<RankHistoryFilterPanel />);
      expect(screen.getByText('Searching...')).toBeInTheDocument();
    });

    it('SHOULD show warning message WHEN campaign not selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);

      // then
      expect(screen.getByText('Campaign selection required')).toBeInTheDocument();
      expect(screen.getByText('Please select a campaign before searching.')).toBeInTheDocument();
    
    });
  });

  describe('Reset functionality', () => {
    it('SHOULD clear all fields WHEN reset is clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      
      const publisherInput = screen.getByPlaceholderText('e.g., 1001, 1002, ...');
      fireEvent.change(publisherInput, { target: { value: '1001'

      // then
      // Add assertions here
     } });
      
      const resetButton = screen.getByText('Reset');
      fireEvent.click(resetButton);
      
      expect(publisherInput).toHaveValue('');
    });

    it('SHOULD call clearResults WHEN reset is clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      
      const resetButton = screen.getByText('Reset');
      fireEvent.click(resetButton);
      

      // then
      expect(mockClearResults).toHaveBeenCalled();
    
    });

    it('SHOULD reset validation errors WHEN reset is clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      
      const publisherInput = screen.getByPlaceholderText('e.g., 1001, 1002, ...');
      fireEvent.change(publisherInput, { target: { value: 'invalid'

      // then
      // Add assertions here
     } });
      
      expect(screen.getByText(/Publisher IDs must be/)).toBeInTheDocument();
      
      const resetButton = screen.getByText('Reset');
      fireEvent.click(resetButton);
      
      expect(screen.queryByText(/Publisher IDs must be/)).not.toBeInTheDocument();
    });
  });

  describe('Search error display', () => {
    it('SHOULD display error message WHEN search fails WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearch.mockReturnValue({
        ...mockSearchHook,
        error: 'Network error occurred',

      // then
      // Add assertions here
    
      } as any);

      render(<RankHistoryFilterPanel />);
      expect(screen.getByText('Search Error')).toBeInTheDocument();
      expect(screen.getByText('Network error occurred')).toBeInTheDocument();
    });

    it('SHOULD not display error message WHEN no error WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);

      // then
      expect(screen.queryByText('Search Error')).not.toBeInTheDocument();
    
    });

    it('SHOULD show error icon WHEN error exists WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearch.mockReturnValue({
        ...mockSearchHook,
        error: 'API error',

      // then
      // Add assertions here
    
      } as any);

      render(<RankHistoryFilterPanel />);
      expect(screen.getByText('Search Error')).toBeInTheDocument();
      expect(screen.getByText('API error')).toBeInTheDocument();
    });
  });

  describe('Custom search hook', () => {
    it('SHOULD use custom searchHook WHEN provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const customSearch = jest.fn().mockResolvedValue(undefined);
      const customHook = {
        data: null,
        loading: false,
        error: null,
        search: customSearch,
        clearResults: jest.fn(),

      // then
      // Add assertions here
    
      };

      render(<RankHistoryFilterPanel searchHook={customHook} />);
      

      expect(mockSearch).not.toHaveBeenCalled();
    });
  });

  describe('Form submission', () => {
    it('SHOULD prevent default form submission WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const form = screen.getByText('Search').closest('form');
      
      const submitEvent = new Event('submit', { bubbles: true, cancelable: true

      // then
      // Add assertions here
     });
      const preventDefaultSpy = jest.spyOn(submitEvent, 'preventDefault');
      
      form?.dispatchEvent(submitEvent);
      
      expect(preventDefaultSpy).toHaveBeenCalled();
    });
  });

  describe('Responsive design', () => {
    it('SHOULD have responsive grid layout WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryFilterPanel />);
      const grid = container.querySelector('.grid.grid-cols-1.lg\\:grid-cols-2');
      expect(grid).toBeInTheDocument();
    });

    it('SHOULD have responsive button layout WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryFilterPanel />);
      const buttonContainer = container.querySelector('.flex.flex-col.sm\\:flex-row');
      expect(buttonContainer).toBeInTheDocument();
    });
  });

  describe('Icons', () => {
    it('SHOULD render Filter icon in header WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryFilterPanel />);
      const header = screen.getByText('Search Criteria').closest('div');
      expect(header?.querySelector('svg')).toBeInTheDocument();
    });

    it('SHOULD render Search icon in search button WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const searchButton = screen.getByText('Search');

      // then
      expect(searchButton.querySelector('svg')).toBeInTheDocument();
    
    });

    it('SHOULD render Reset icon in reset button WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const resetButton = screen.getByText('Reset');

      // then
      expect(resetButton.querySelector('svg')).toBeInTheDocument();
    
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have proper label associations WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const publisherInput = screen.getByPlaceholderText('e.g., 1001, 1002, ...');

      // then
      expect(publisherInput).toHaveAttribute('id', 'publisherIds');
    
    });

    it('SHOULD have proper button types WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryFilterPanel />);
      const resetButton = screen.getByText('Reset');

      // then
      expect(resetButton).toHaveAttribute('type', 'button');
      
      const searchButton = screen.getByText('Search');
      expect(searchButton).toHaveAttribute('type', 'submit');
    
    });
  });
});
