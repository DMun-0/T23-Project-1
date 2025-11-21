import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as api from '../../api/fetch';
import BoligPrisHeatmap from '../BoligPrisHeatmap';
// Mock data
const mockRegions = [
  { code: '1', name: 'Oslo', pricePerSqm: 100000 },
  { code: '2', name: 'Bergen', pricePerSqm: 70000 },
];

const renderWithClient = (ui: ReactElement) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: 0 } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
};

describe('BoligPrisHeatmap', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('viser regioner fra API', async () => {
    vi.spyOn(api, 'fetchRegionData').mockResolvedValue(mockRegions);
    renderWithClient(<BoligPrisHeatmap />);

    expect(await screen.findByText('Oslo')).toBeInTheDocument();
    expect(await screen.findByText(/Pris per kvm/)).toBeInTheDocument();
  });

  it('kan legge til og fjerne favoritt', async () => {
    vi.spyOn(api, 'fetchRegionData').mockResolvedValue(mockRegions);
    renderWithClient(<BoligPrisHeatmap />);
    const user = userEvent.setup();

    const favButton = await screen.findByRole('button', { name: 'Legg til i favoritter' });
    await user.click(favButton);
    expect(await screen.findByRole('button', { name: 'Fjern fra favoritter' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );

    await user.click(screen.getByRole('button', { name: 'Fjern fra favoritter' }));
    expect(await screen.findByRole('button', { name: 'Legg til i favoritter' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('oppdaterer når man blar til neste region', async () => {
    vi.spyOn(api, 'fetchRegionData').mockResolvedValue(mockRegions);
    renderWithClient(<BoligPrisHeatmap />);
    const user = userEvent.setup();

    expect(await screen.findByText('Oslo')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Neste' }));
    expect(await screen.findByText('Bergen')).toBeInTheDocument();
  });
});
