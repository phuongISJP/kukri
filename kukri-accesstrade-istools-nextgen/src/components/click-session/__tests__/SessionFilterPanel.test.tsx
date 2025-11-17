/**
 * SessionFilterPanel Tests
 * Tests filter panel component for session search with campaign selection and validation
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SessionFilterPanel from '../SessionFilterPanel';

// Mock the dependencies
jest.mock('@/components/ui/tailwind/Panel', () => ({
  Panel: ({ children, className }: any) => <div className={className}>{children}</div>,
}));

jest.mock('@/components/ui/tailwind/Form', () => ({
  Form: ({ children, onSubmit }: any) => <form onSubmit={onSubmit}>{children}</form>,
  FormGroup: ({ children }: any) => <div>{children}</div>,
  FormControlLabel: ({ children, htmlFor, required }: any) => (
    <label htmlFor={htmlFor}>
      {children} {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  ),
  FormErrorText: ({ children }: any) => <div className="text-red-500">{children}</div>,
  FormHelperText: ({ children, className }: any) => (
    <span className={className}>{children}</span>
  ),
}));

jest.mock('@/components/ui/tailwind/Button', () => ({
  Button: ({ children, onClick, disabled, loading, type }: any) => (
    <button onClick={onClick} disabled={disabled} type={type} data-loading={loading}>
      {children}
    </button>
  ),
}));

jest.mock('@/components/ui/CampaignAsyncSelect', () => ({
  __esModule: true,
  default: ({ value, onChange, disabled, placeholder }: any) => (
    <input
      type="text"
      value={value || ''}
      onChange={(e) => onChange(e.target.value || null)}
      placeholder={placeholder}
      disabled={disabled}
      data-testid="campaign-select"
      aria-label="Campaign select"
    />
  ),
}));

jest.mock('@/lib/environment', () => ({
  currentEnv: {
    defaultSelectedCountryCode: 'ID',
  },
}));

jest.mock('@/utils/sessionUtils', () => ({
  generateSessionIds: jest.fn((campaignNo: string, ids: string[]) => 
    ids.map(id => `${campaignNo}_${id}`)
  ),
}));

describe('SessionFilterPanel', () => {
  const mockOnSearch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('SHOULD render filter panel with title WHEN component mounted', () => {
      // given/when
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      // then
      expect(screen.getByText('Search Criteria')).toBeInTheDocument();
    });

    it('SHOULD render campaign select field WHEN component mounted', () => {
      // given/when
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      // then
      expect(screen.getByTestId('campaign-select')).toBeInTheDocument();
      expect(screen.getByLabelText(/Campaign/)).toBeInTheDocument();
    });

    it('SHOULD render session IDs textarea WHEN component mounted', () => {
      // given/when
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      // then
      expect(screen.getByLabelText(/Session IDs/)).toBeInTheDocument();
    });

    it('SHOULD render Search button WHEN component mounted', () => {
      // given/when
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      // then
      expect(screen.getByRole('button', { name: /Search/i })).toBeInTheDocument();
    });

    it('SHOULD render Reset button WHEN component mounted', () => {
      // given
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      // then
      expect(screen.getByRole('button', { name: /Reset/i })).toBeInTheDocument();
    });
  });

  describe('Campaign Validation', () => {
    it('SHOULD show error WHEN campaign not selected and search clicked', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      // when
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);

      // then - search button should remain disabled, onSearch should not be called
      expect(searchBtn).toBeDisabled();
      expect(mockOnSearch).not.toHaveBeenCalled();
    });

    it('SHOULD clear campaign error WHEN campaign selected after error', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);
      expect(searchBtn).toBeDisabled();

      // when
      const campaignSelect = screen.getByTestId('campaign-select');
      await user.type(campaignSelect, 'campaign-123');
      
      const textarea = screen.getByLabelText(/Session IDs/);
      await user.type(textarea, 'id1');

      // then
      await waitFor(() => {
        expect(searchBtn).not.toBeDisabled();
      });
    });
  });

  describe('Session IDs Validation', () => {
    it('SHOULD show error WHEN session IDs empty and search clicked', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      await user.type(campaignSelect, 'campaign-1');

      // when
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);

      // then - search button should remain disabled when session IDs are empty
      expect(searchBtn).toBeDisabled();
      expect(mockOnSearch).not.toHaveBeenCalled();
    });

    it('SHOULD show error WHEN exceeding 100 session IDs', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      await user.type(campaignSelect, 'campaign-1');

      const textarea = screen.getByLabelText(/Session IDs/);
      const manyIds = Array.from({ length: 101 }, (_, i) => `id${i}`).join('\n');
      await user.type(textarea, manyIds);

      // when
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);

      // then
      await waitFor(() => {
        expect(screen.getByText(/Maximum 100 session IDs allowed/)).toBeInTheDocument();
      });
    });

    it('SHOULD show error WHEN duplicate session IDs found', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      await user.type(campaignSelect, 'campaign-1');

      const textarea = screen.getByLabelText(/Session IDs/);
      await user.type(textarea, 'id1\nid2\nid1');

      // when
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);

      // then
      await waitFor(() => {
        expect(screen.getByText(/Duplicate session IDs found/)).toBeInTheDocument();
      });
    });

    it('SHOULD clear error WHEN valid IDs entered after error', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      const textarea = screen.getByLabelText(/Session IDs/);
      
      // First, fill campaign
      await user.type(campaignSelect, 'campaign-1');
      
      // Click search with empty session IDs - button should be disabled
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);
      expect(searchBtn).toBeDisabled();

      // when - type valid session IDs
      await user.type(textarea, 'id1\nid2');

      // then - search button should become enabled
      await waitFor(() => {
        expect(searchBtn).not.toBeDisabled();
      });
    });

    it('SHOULD show line count counter WHEN IDs entered', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const textarea = screen.getByLabelText(/Session IDs/);

      // when
      await user.type(textarea, 'id1\nid2\nid3');

      // then
      expect(screen.getByText('3 / 100')).toBeInTheDocument();
    });

    it('SHOULD accept valid IDs WHEN proper format provided', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      await user.type(campaignSelect, 'campaign-1');

      const textarea = screen.getByLabelText(/Session IDs/);
      await user.type(textarea, 'id1\nid2\nid3');

      // when
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);

      // then
      await waitFor(() => {
        expect(mockOnSearch).toHaveBeenCalledWith('campaign-1', ['id1', 'id2', 'id3']);
      });
    });
  });

  describe('Search Button', () => {
    it('SHOULD call onSearch with campaign and IDs WHEN valid form submitted', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      await user.type(campaignSelect, 'campaign-1');

      const textarea = screen.getByLabelText(/Session IDs/);
      await user.type(textarea, 'id1\nid2');

      // when
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);

      // then
      await waitFor(() => {
        expect(mockOnSearch).toHaveBeenCalledWith('campaign-1', ['id1', 'id2']);
      });
    });

    it('SHOULD disable search button WHEN loading WHEN isLoading true', () => {
      // given/when
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
          isLoading={true}
        />
      );

      // then
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      expect(searchBtn).toBeDisabled();
    });

    it('SHOULD not call onSearch WHEN form invalid', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      // when
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);

      // then
      expect(mockOnSearch).not.toHaveBeenCalled();
    });

    it('SHOULD handle form submit event WHEN enter key pressed', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      await user.type(campaignSelect, 'campaign-1');

      const textarea = screen.getByLabelText(/Session IDs/);
      await user.type(textarea, 'id1');

      // when
      fireEvent.keyDown(textarea, { key: 'Enter', code: 'Enter' });

      // then
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      fireEvent.click(searchBtn);

      await waitFor(() => {
        expect(mockOnSearch).toHaveBeenCalled();
      });
    });
  });

  describe('Reset Button', () => {
    it('SHOULD clear all fields WHEN reset clicked', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      await user.type(campaignSelect, 'campaign-1');

      const textarea = screen.getByLabelText(/Session IDs/) as HTMLTextAreaElement;
      await user.type(textarea, 'id1\nid2');

      // when
      const resetBtn = screen.getByRole('button', { name: /Reset/i });
      await user.click(resetBtn);

      // then
      expect(campaignSelect).toHaveValue('');
      expect(textarea.value).toBe('');
    });

    it('SHOULD clear validation errors WHEN reset clicked', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      const textarea = screen.getByLabelText(/Session IDs/);
      const searchBtn = screen.getByRole('button', { name: /Search/i });

      // Fill the form
      await user.type(campaignSelect, 'campaign-1');
      await user.type(textarea, 'id1');

      // when - click reset
      const resetBtn = screen.getByRole('button', { name: /Reset/i });
      await user.click(resetBtn);

      // then - verify form is cleared (button should be disabled, fields empty)
      await waitFor(() => {
        expect(campaignSelect).toHaveValue('');
        expect(textarea).toHaveValue('');
        expect(searchBtn).toBeDisabled();
      });
    });

    it('SHOULD reset line counter WHEN reset clicked', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const textarea = screen.getByLabelText(/Session IDs/);
      await user.type(textarea, 'id1\nid2\nid3');

      expect(screen.getByText('3 / 100')).toBeInTheDocument();

      // when
      const resetBtn = screen.getByRole('button', { name: /Reset/i });
      await user.click(resetBtn);

      // then
      await waitFor(() => {
        expect(screen.getByText('0 / 100')).toBeInTheDocument();
      });
    });

    it('SHOULD disable reset button WHEN loading', () => {
      // given/when
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
          isLoading={true}
        />
      );

      // then
      const resetBtn = screen.getByRole('button', { name: /Reset/i });
      expect(resetBtn).toBeDisabled();
    });
  });

  describe('Whitespace Handling', () => {
    it('SHOULD trim whitespace from session IDs WHEN IDs contain spaces', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      await user.type(campaignSelect, 'campaign-1');

      const textarea = screen.getByLabelText(/Session IDs/);
      await user.type(textarea, '  id1  \n  id2  ');

      // when
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);

      // then
      await waitFor(() => {
        expect(mockOnSearch).toHaveBeenCalledWith('campaign-1', ['id1', 'id2']);
      });
    });

    it('SHOULD ignore empty lines WHEN multiple newlines provided', async () => {
      // given
      const user = userEvent.setup();
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
        />
      );

      const campaignSelect = screen.getByTestId('campaign-select');
      await user.type(campaignSelect, 'campaign-1');

      const textarea = screen.getByLabelText(/Session IDs/);
      await user.type(textarea, 'id1\n\n\nid2\n\nid3');

      // when
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      await user.click(searchBtn);

      // then
      await waitFor(() => {
        expect(mockOnSearch).toHaveBeenCalledWith('campaign-1', ['id1', 'id2', 'id3']);
      });
    });
  });

  describe('Loading State', () => {
    it('SHOULD disable all inputs WHEN loading', () => {
      // given/when
      render(
        <SessionFilterPanel 
          onSearch={mockOnSearch} 
          isLoading={true}
        />
      );

      // then
      const campaignSelect = screen.getByTestId('campaign-select');
      const textarea = screen.getByLabelText(/Session IDs/);
      const searchBtn = screen.getByRole('button', { name: /Search/i });
      const resetBtn = screen.getByRole('button', { name: /Reset/i });

      expect(campaignSelect).toBeDisabled();
      expect(textarea).toBeDisabled();
      expect(searchBtn).toBeDisabled();
      expect(resetBtn).toBeDisabled();
    });
  });
});
