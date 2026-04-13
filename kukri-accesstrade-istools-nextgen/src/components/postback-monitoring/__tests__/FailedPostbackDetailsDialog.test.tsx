/**
 * Unit Tests: FailedPostbackDetailsDialog Component
 * Tests dialog display, pagination, data rendering, error handling
 */

import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FailedPostbackDetailsDialog } from '../FailedPostbackDetailsDialog';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { postbackApi } from '@/store/features/postback/postbackApi';

const mockFailedPostbacks = [
  {
    conversionId: 'CONV-001',
    postbackUrl: 'https://example.com/postback?id=1',
    errorMessage: 'Connection timeout',
    retryCount: 3,
  },
  {
    conversionId: 'CONV-002',
    postbackUrl: 'https://example.com/postback?id=2',
    errorMessage: 'Invalid response',
    retryCount: 2,
  },
  {
    conversionId: 'CONV-003',
    postbackUrl: 'https://example.com/postback?id=3',
    errorMessage: 'Server error 500',
    retryCount: 5,
  },
  {
    conversionId: 'CONV-004',
    postbackUrl: 'https://example.com/postback?id=4',
    errorMessage: 'Network error',
    retryCount: 1,
  },
  {
    conversionId: 'CONV-005',
    postbackUrl: 'https://example.com/postback?id=5',
    errorMessage: 'Timeout',
    retryCount: 4,
  },
  {
    conversionId: 'CONV-006',
    postbackUrl: 'https://example.com/postback?id=6',
    errorMessage: 'DNS resolution failed',
    retryCount: 2,
  },
  {
    conversionId: 'CONV-007',
    postbackUrl: 'https://example.com/postback?id=7',
    errorMessage: 'Connection refused',
    retryCount: 3,
  },
  {
    conversionId: 'CONV-008',
    postbackUrl: 'https://example.com/postback?id=8',
    errorMessage: 'SSL certificate error',
    retryCount: 1,
  },
  {
    conversionId: 'CONV-009',
    postbackUrl: 'https://example.com/postback?id=9',
    errorMessage: 'Request timeout',
    retryCount: 6,
  },
  {
    conversionId: 'CONV-010',
    postbackUrl: 'https://example.com/postback?id=10',
    errorMessage: 'Invalid JSON response',
    retryCount: 2,
  },
  {
    conversionId: 'CONV-011',
    postbackUrl: 'https://example.com/postback?id=11',
    errorMessage: 'Rate limit exceeded',
    retryCount: 7,
  },
];

// Mock the RTK Query hook
const mockUseGetFailedPostbackDetailsQuery = jest.fn();
jest.mock('@/store/features/postback/postbackApi', () => ({
  useGetFailedPostbackDetailsQuery: (...args: any[]) => mockUseGetFailedPostbackDetailsQuery(...args),
}));

const createMockStore = () =>
  configureStore({
    reducer: {
      [postbackApi.reducerPath]: postbackApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(postbackApi.middleware),
  });

const renderWithProvider = (component: React.ReactElement) => {
  const store = createMockStore();
  return render(<Provider store={store}>{component}</Provider>);
};

describe('FailedPostbackDetailsDialog', () => {
  const defaultProps = {
    isOpen: true,
    onClose: jest.fn(),
    campaignId: 'CAMP-123',
    siteId: 'SITE-456',
    fromDate: '2026-03-01',
    toDate: '2026-03-31',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Initial State', () => {
    it('SHOULD display dialog WHEN isOpen is true', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // then
      expect(screen.getByText('Failed Postback Details')).toBeVisible();
    });

    it('SHOULD NOT display dialog WHEN isOpen is false', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} isOpen={false} />);

      // then
      expect(screen.queryByText('Failed Postback Details')).not.toBeInTheDocument();
    });
  });

  describe('Loading State', () => {
    it('SHOULD display loading spinner WHEN data is loading', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: undefined,
        isLoading: true,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // then
      expect(screen.getByText(/loading failed postback details/i)).toBeVisible();
    });
  });

  describe('Error State', () => {
    it('SHOULD display error message WHEN API request fails', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // then
      expect(screen.getByText(/failed to load postback details/i)).toBeVisible();
    });
  });

  describe('Empty State', () => {
    it('SHOULD display empty state WHEN no failed postbacks exist', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: [] },
        isLoading: false,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // then
      expect(screen.getByText(/no failed postback details found/i)).toBeVisible();
    });
  });

  describe('Data Display', () => {
    it('SHOULD display all 4 required fields for each postback', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: [mockFailedPostbacks[0]] },
        isLoading: false,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // then
      expect(screen.getByText('CONV-001')).toBeVisible();
      expect(screen.getByText('https://example.com/postback?id=1')).toBeVisible();
      expect(screen.getByText('Connection timeout')).toBeVisible();
      expect(screen.getByText('3')).toBeVisible();
    });

    it('SHOULD display first 10 items on page 1', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // then
      expect(screen.getByText('CONV-001')).toBeVisible();
      expect(screen.getByText('CONV-010')).toBeVisible();
      expect(screen.queryByText('CONV-011')).not.toBeInTheDocument(); // 11th item not visible
    });

    it('SHOULD NOT display timestamps', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // then
      expect(screen.queryByText(/\d{2}:\d{2}:\d{2}/)).not.toBeInTheDocument();
    });
  });

  describe('Pagination', () => {
    it('SHOULD show page 1 of 2 WHEN there are 11 items', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // then
      expect(screen.getByText('Page 1 of 2')).toBeVisible();
    });

    it('SHOULD disable Previous button on first page', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // then
      const prevButton = screen.getByRole('button', { name: /previous/i });
      expect(prevButton).toBeDisabled();
    });

    it('SHOULD navigate to page 2 WHEN Next button is clicked', async () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // when
      const nextButton = screen.getByRole('button', { name: /next/i });
      await userEvent.click(nextButton);

      // then
      await waitFor(() => {
        expect(screen.getByText('Page 2 of 2')).toBeVisible();
        expect(screen.getByText('CONV-011')).toBeVisible();
        expect(screen.queryByText('CONV-001')).not.toBeInTheDocument();
      });
    });

    it('SHOULD disable Next button on last page', async () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);
      
      // when
      const nextButton = screen.getByRole('button', { name: /next/i });
      await userEvent.click(nextButton);

      // then
      await waitFor(() => {
        expect(nextButton).toBeDisabled();
      });
    });

    it('SHOULD navigate back to page 1 WHEN Previous button is clicked from page 2', async () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);
      
      const nextButton = screen.getByRole('button', { name: /next/i });
      await userEvent.click(nextButton);
      await waitFor(() => expect(screen.getByText('Page 2 of 2')).toBeVisible());

      // when
      const prevButton = screen.getByRole('button', { name: /previous/i });
      await userEvent.click(prevButton);

      // then
      await waitFor(() => {
        expect(screen.getByText('Page 1 of 2')).toBeVisible();
        expect(screen.getByText('CONV-001')).toBeVisible();
      });
    });
  });

  describe('Close Functionality', () => {
    it('SHOULD call onClose WHEN close button is clicked', async () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });
      const onClose = jest.fn();
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} onClose={onClose} />);

      // when
      const closeButton = screen.getByRole('button', { name: /close/i });
      await userEvent.click(closeButton);

      // then
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('SHOULD reset to page 1 WHEN dialog is closed and reopened', async () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: mockFailedPostbacks },
        isLoading: false,
        isError: false,
      });
      
      const { rerender } = renderWithProvider(
        <FailedPostbackDetailsDialog {...defaultProps} />
      );
      
      // Navigate to page 2
      const nextButton = screen.getByRole('button', { name: /next/i });
      await userEvent.click(nextButton);
      await waitFor(() => expect(screen.getByText('Page 2 of 2')).toBeVisible());

      // when
      // Close dialog
      rerender(
        <Provider store={createMockStore()}>
          <FailedPostbackDetailsDialog {...defaultProps} isOpen={false} />
        </Provider>
      );
      
      // Reopen dialog
      rerender(
        <Provider store={createMockStore()}>
          <FailedPostbackDetailsDialog {...defaultProps} isOpen={true} />
        </Provider>
      );

      // then
      await waitFor(() => {
        expect(screen.getByText('Page 1 of 2')).toBeVisible();
      });
    });
  });

  describe('API Integration', () => {
    it('SHOULD call API with correct parameters', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: { data: [] },
        isLoading: false,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} />);

      // then
      expect(mockUseGetFailedPostbackDetailsQuery).toHaveBeenCalledWith(
        {
          campaignId: 'CAMP-123',
          siteId: 'SITE-456',
          fromDate: '2026-03-01',
          toDate: '2026-03-31',
        },
        { skip: false }
      );
    });

    it('SHOULD skip API call WHEN dialog is closed', () => {
      // given
      mockUseGetFailedPostbackDetailsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: false,
      });

      // when
      renderWithProvider(<FailedPostbackDetailsDialog {...defaultProps} isOpen={false} />);

      // then
      expect(mockUseGetFailedPostbackDetailsQuery).toHaveBeenCalledWith(
        expect.any(Object),
        { skip: true }
      );
    });
  });
});
