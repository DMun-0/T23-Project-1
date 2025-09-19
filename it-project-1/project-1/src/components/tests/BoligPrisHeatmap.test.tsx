
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { vi } from "vitest";
import BoligPrisHeatmap from "../BoligPrisHeatmap";
import * as api from "../../api/fetch";
// Mock data
const mockRegions = [
  { code: "1", name: "Oslo", pricePerSqm: 100000, isFavorite: false },
  { code: "2", name: "Bergen", pricePerSqm: 70000, isFavorite: false },
];
// Mock fetchRegionData
vi.spyOn(api, "fetchRegionData").mockResolvedValue(mockRegions);
describe("BoligPrisHeatmap", () => {
  it("viser regioner fra API", async () => {
    render(<BoligPrisHeatmap />);
    expect(await screen.findByText("Oslo")).toBeInTheDocument();
    expect(
      await screen.findByText(/Pris per kvadratmeter/),
    ).toBeInTheDocument();
  });
  it("kan legge til og fjerne favoritt", async () => {
    render(<BoligPrisHeatmap />);
    // Vent til data er lastet inn
    const favButton = await screen.findByRole("button", { name: "☆" });
    expect(favButton).toBeInTheDocument();
    // Klikk for å legge til favoritt
    fireEvent.click(favButton);
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "★" })).toBeInTheDocument();
    });
    // Klikk for å fjerne favoritt
    fireEvent.click(screen.getByRole("button", { name: "★" }));
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "☆" })).toBeInTheDocument();
    });
  });
  it("oppdaterer når man blar til neste region", async () => {
    render(<BoligPrisHeatmap />);
    // Vent på første region
    expect(await screen.findByText("Oslo")).toBeInTheDocument();
    // Klikk "Neste"
    fireEvent.click(screen.getByText("Neste →"));
    // Nå skal Bergen vises
    expect(await screen.findByText("Bergen")).toBeInTheDocument();
  });
});

