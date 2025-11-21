import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Header from '../Header';

const noop = () => {};

describe('Header', () => {
  it('viser kontroller for sortering og filter', () => {
    render(
      <Header
        sortAscending={true}
        setSortAscending={noop}
        filterMaxPrice={null}
        setFilterMaxPrice={noop}
        showFavoritesOnly={false}
        setShowFavoritesOnly={noop}
        onResetFilters={noop}
        minPrice={null}
      />
    );

    expect(screen.getByText('Boligpris Heatmap')).toBeInTheDocument();
    expect(screen.getByLabelText('Sortering')).toBeInTheDocument();
    expect(screen.getByLabelText('Maks pris per kvm')).toBeInTheDocument();
    expect(screen.getByLabelText('Åpne filtermeny')).toBeInTheDocument();
  });
});
