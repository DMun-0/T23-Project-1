import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactElement } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as api from '../../api/fetch';
import BoligPrisHeatmap from '../BoligPrisHeatmap';

// Mock data
const mockRegions = [
  { code: '1', name: 'Oslo', pricePerSqm: 100000 },
  { code: '2', name: 'Bergen', pricePerSqm: 70000 },
];
// Opprett en QueryClient for testene
const queryClient = new QueryClient();

const renderWithClient = (ui: ReactElement) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: 0 } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
};

test('viser regioner og navigasjon', async () => {
  render(
    <QueryClientProvider client={queryClient}>
      <BoligPrisHeatmap />
    </QueryClientProvider>
  );

  // bruk findBy, getBy etc. som før
  expect(await screen.findByText('Oslo')).toBeInTheDocument();
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: 'Neste' }));
  expect(await screen.findByRole('heading', { level: 2, name: 'Bergen' })).toBeInTheDocument();
});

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
    expect(await screen.findByRole('heading', { level: 2, name: 'Bergen' })).toBeInTheDocument();
  });


  it('sorterer regioner etter pris per kvm høyest -> lavest', async () => {
    vi.spyOn(api, 'fetchRegionData').mockResolvedValue([
      { code: '1', name: 'Oslo', pricePerSqm: 84342 },
      { code: '2', name: 'Bergen', pricePerSqm: 53207 },
      { code: '3', name: 'Trondheim - Tråante', pricePerSqm: 52349 },
      { code: '4', name: 'Stavanger', pricePerSqm: 51416 },
    ]);
  
    renderWithClient(<BoligPrisHeatmap />);
    const user = userEvent.setup();
  
    const sortSelect = await screen.findByLabelText('Sortering');
    await user.selectOptions(sortSelect, 'desc'); // Høyest pris først
  
    // Første region: Oslo
    expect(await screen.findByRole('heading', { level: 2 })).toHaveTextContent('Oslo');
    expect(await screen.findByText(/Pris per kvm/)).toHaveTextContent('84 342');
  
    // Bla til neste region: Bergen
    const nextButton = screen.getByRole('button', { name: 'Neste' });
    await user.click(nextButton);
    expect(await screen.findByRole('heading', { level: 2 })).toHaveTextContent('Bergen');
    expect(await screen.findByText(/Pris per kvm/)).toHaveTextContent('53 207');
  
    // Bla til neste region: Trondheim
    await user.click(nextButton);
    expect(await screen.findByRole('heading', { level: 2 })).toHaveTextContent('Trondheim - Tråante');
    expect(await screen.findByText(/Pris per kvm/)).toHaveTextContent('52 349');
  });

  it('sorterer regioner etter pris per kvm lavest -> høyest', async () => {
    vi.spyOn(api, 'fetchRegionData').mockResolvedValue([
      { code: '1', name: 'Oslo', pricePerSqm: 84342 },
      { code: '2', name: 'Bergen', pricePerSqm: 53207 },
      { code: '3', name: 'Trondheim - Tråante', pricePerSqm: 52349 },
      { code: '4', name: 'Stavanger', pricePerSqm: 51416 },
    ]);
  
    renderWithClient(<BoligPrisHeatmap />);
    const user = userEvent.setup();
  
    const sortSelect = await screen.findByLabelText('Sortering');
    await user.selectOptions(sortSelect, 'asc'); // Lavest pris først
  
    const nextButton = screen.getByRole('button', { name: 'Neste' });
  
    // Første region: Stavanger
    expect(await screen.findByRole('heading', { level: 2 })).toHaveTextContent('Stavanger');
    expect(await screen.findByText(/Pris per kvm/)).toHaveTextContent('51 416');
  
    // Neste: Trondheim
    await user.click(nextButton);
    expect(await screen.findByRole('heading', { level: 2 })).toHaveTextContent('Trondheim - Tråante');
    expect(await screen.findByText(/Pris per kvm/)).toHaveTextContent('52 349');
  
    // Neste: Bergen
    await user.click(nextButton);
    expect(await screen.findByRole('heading', { level: 2 })).toHaveTextContent('Bergen');
    expect(await screen.findByText(/Pris per kvm/)).toHaveTextContent('53 207');
  
    // Neste: Oslo
    await user.click(nextButton);
    expect(await screen.findByRole('heading', { level: 2 })).toHaveTextContent('Oslo');
    expect(await screen.findByText(/Pris per kvm/)).toHaveTextContent('84 342');
  });
  



  it('viser riktig pris per kvm for Oslo', async () => {
    vi.spyOn(api, 'fetchRegionData').mockResolvedValue([
      { code: '1', name: 'Oslo', pricePerSqm: 84342 },
    ]);
  
    renderWithClient(<BoligPrisHeatmap />);
    const user = userEvent.setup();
  
    // Vent på at Oslo vises
    const osloHeading = await screen.findByRole('heading', { level: 2 });
    expect(osloHeading).toHaveTextContent('Oslo');
  
    // Sjekk prisen
    const priceElement = await screen.findByText(/Pris per kvm/);
    expect(priceElement).toHaveTextContent('84 342');
  });
  
  it('viser melding når API returnerer tom liste', async () => {
    vi.spyOn(api, 'fetchRegionData').mockResolvedValue([]);
    renderWithClient(<BoligPrisHeatmap />);
    
    // Sjekk at ingen regioner vises
    const headings = screen.queryAllByRole('heading', { level: 2 });
    expect(headings).toHaveLength(0);
    
    // Sjekk at komponenten viser fallback-melding
    expect(await screen.findByText(/ingen data å vise/i)).toBeInTheDocument();
  });
  
  it('viser feilmelding når API-kall feiler', async () => {
    vi.spyOn(api, 'fetchRegionData').mockRejectedValue(new Error('Network error'));
    
    renderWithClient(<BoligPrisHeatmap />);
    
    // Sjekk at ingen regioner vises
    const headings = screen.queryAllByRole('heading', { level: 2 });
    expect(headings).toHaveLength(0);
  
    // Sjekk at komponenten viser riktig feilmelding
    expect(
      await screen.findByText(/Feil ved henting av data: Network error/i)
    ).toBeInTheDocument();
  });
});
