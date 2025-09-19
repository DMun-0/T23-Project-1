import { render } from "@testing-library/react";
import Header from "../Header";
import { describe, it, expect } from "vitest";

describe("Header", () => {
  it("matcher snapshot", () => {
    const { asFragment } = render(
      <Header
        sortAscending={true}
        setSortAscending={() => {}}
        filterMaxPrice={null}
        setFilterMaxPrice={() => {}}
        showFavoritesOnly={false}
        setShowFavoritesOnly={() => {}}
      />,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
