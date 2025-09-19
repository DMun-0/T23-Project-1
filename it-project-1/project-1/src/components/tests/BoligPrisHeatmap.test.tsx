import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BoligPrisHeatmap from "../BoligPrisHeatmap";

// Lag en funksjon som lager en ny QueryClient hver gang
const renderWithClient = (ui: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false, // unngå å prøve på nytt under test
      },
    },
  });

  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
};

describe("BoligPrisHeatmap", () => {
  it("renders without crashing", () => {
    renderWithClient(<BoligPrisHeatmap />);
    expect(screen.getByText(/Boligpris Heatmap/i)).toBeInTheDocument();
  });
});
