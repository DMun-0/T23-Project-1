import React from "react";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BoligPrisHeatmap from "../BoligPrisHeatmap";

const queryClient = new QueryClient();

describe("BoligPrisHeatmap", () => {
  it("renders without crashing", () => {
    render(
      <QueryClientProvider client={queryClient}>
        <BoligPrisHeatmap />
      </QueryClientProvider>
    );

    // Vi sjekker bare at overskriften vises
    expect(screen.getByText(/Boligpris Heatmap/i)).toBeInTheDocument();
  });
});
