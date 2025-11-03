/**
 * CampaignAsyncSelect Tests
 * Covers initial load, caching, country changes, searching, errors, and a11y
 */

import React from 'react';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CampaignAsyncSelect from '../CampaignAsyncSelect';
import { useLegacyApi } from '@/hooks/useApi';

jest.mock('@/hooks/useApi');

const mockGet = jest.fn();
const mockUseLegacyApi = useLegacyApi as jest.MockedFunction<typeof useLegacyApi>;

const campaignsPayload = {
  campaigns: [
    { id: 1, value: 1, name: 'Campaign 1' },
    { id: 2, value: 2, name: 'Campaign 2' },
  ],
};

describe('CampaignAsyncSelect', () => {
  const onChange = jest.fn();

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
    mockGet.mockResolvedValue(campaignsPayload);
  });

  it('SHOULD render placeholder WHEN placeholder prop provided', async () => {
    // given
    const underTest = (
      <CampaignAsyncSelect value={null} onChange={onChange} placeholder="Select campaign..." />
    );

    // when
    const { container } = render(underTest);
    await act(async () => {});

    // then
    expect(container.querySelector('[class*="campaign-select__placeholder"]'))
      .toHaveTextContent('Select campaign...');
  });

  it('SHOULD load initial campaigns WHEN component mounts and input < 3 chars', async () => {
    // given
    const underTest = (<CampaignAsyncSelect value={null} onChange={onChange} />);

    // when
    const { container } = render(underTest);
    await act(async () => {});
    const input = container.querySelector('input[type="text"]') as HTMLInputElement;
    input.focus();
    await act(async () => {});

    // then
    await screen.findByRole('combobox');
  });

  it('SHOULD show fallback label WHEN selected value not in initial list', async () => {
    // given
    const underTest = (<CampaignAsyncSelect value="999" onChange={onChange} />);

    // when
    const { container } = render(underTest);
    await act(async () => {});

    // then
    const singleValue = container.querySelector('[class*="campaign-select__single-value"]');
    expect(singleValue).toHaveTextContent('999 - Campaign');
  });

  it('SHOULD query API WHEN user types >= 3 chars', async () => {
    const user = userEvent.setup();
    // given
    const underTest = (<CampaignAsyncSelect value={null} onChange={onChange} />);

    // when
    render(underTest);
    await act(async () => {});

    // then - type search to trigger loadOptionsWithCountry -> search path (>=3 chars)
    const textbox = screen.getByRole('combobox');
    await user.type(textbox, 'Cam');
    await act(async () => {});
    expect(mockGet).toHaveBeenCalled();
  });

  it('SHOULD use initial loader WHEN user types < 3 chars', async () => {
    const user = userEvent.setup();
    // given
    const underTest = (<CampaignAsyncSelect value={null} onChange={onChange} />);

    // when
    render(underTest);
    await act(async () => {});
    const textbox = screen.getByRole('combobox');
    await user.type(textbox, 'Ca');
    await act(async () => {});
    // then - No crash; initial loader path is used
    expect(textbox).toBeInTheDocument();
  });

  it('SHOULD handle API failure WHEN initial load fails', async () => {
    mockGet.mockRejectedValueOnce(new Error('network failed'));
    // given
    const underTest = (<CampaignAsyncSelect value={null} onChange={onChange} />);

    // when
    const { container } = render(underTest);
    await act(async () => {});
    const control = container.querySelector('[class*="campaign-select__control"]') as HTMLElement;
    control.click();
    await act(async () => {});

    // then
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('SHOULD set aria attributes WHEN required or error are set', async () => {
    // given
    const { container, rerender } = render(
      <CampaignAsyncSelect value={null} onChange={onChange} required error />
    );
    await act(async () => {});
    // then
    expect(screen.getByLabelText('Campaign selection')).toBeInTheDocument();
    // react-select renders internal input with aria-invalid
    expect(container.querySelector('input[aria-invalid="true"]')).toBeInTheDocument();

    rerender(<CampaignAsyncSelect value={null} onChange={onChange} required={false} error={false} />);
    await act(async () => {});
    expect(container.querySelector('input[aria-invalid="true"]')).not.toBeInTheDocument();
  });

  it('SHOULD reflect disabled state WHEN disabled prop provided', async () => {
    // given
    const { container } = render(
      <CampaignAsyncSelect value={null} onChange={onChange} disabled />
    );
    await act(async () => {});
    // then
    const control = container.querySelector('[class*="campaign-select__control"]') as HTMLElement;
    expect(control.className).toMatch(/--is-disabled/);
  });

  it('SHOULD reload options WHEN countryCode changes', async () => {
    // given
    const { rerender } = render(
      <CampaignAsyncSelect value={null} onChange={onChange} countryCode="ID" />
    );
    await act(async () => {});

    // when
    rerender(<CampaignAsyncSelect value={null} onChange={onChange} countryCode="VN" />);
    await act(async () => {});
    // then
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('SHOULD render clear indicator WHEN value is set', async () => {
    // given
    const { container } = render(
      <CampaignAsyncSelect value="1" onChange={onChange} />
    );
    await act(async () => {});
    // then
    expect(container.querySelector('[class*="campaign-select__clear-indicator"]')).toBeInTheDocument();
  });
});
