import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SortDropdown } from "../SortDropdown";
import { SORT_ORDERS } from "../../shared/interfaces/sorting";

describe("SortDropdown", () => {
  it("renders the sort dropdown with label", () => {
    const mockOnChange = jest.fn();
    render(
      <SortDropdown value={SORT_ORDERS.Recommended} onChange={mockOnChange} />
    );

    expect(screen.getByLabelText("Sort by:")).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("displays all sort options", () => {
    const mockOnChange = jest.fn();
    render(
      <SortDropdown value={SORT_ORDERS.Recommended} onChange={mockOnChange} />
    );

    expect(
      screen.getByRole("option", { name: "Recommended" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Price: Low to High" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Price: High to Low" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Largest Discount" })
    ).toBeInTheDocument();
  });

  it("shows the currently selected value", () => {
    const mockOnChange = jest.fn();
    render(
      <SortDropdown
        value={SORT_ORDERS.PriceLowToHigh}
        onChange={mockOnChange}
      />
    );

    const select = screen.getByRole("combobox") as HTMLSelectElement;
    expect(select.value).toBe(String(SORT_ORDERS.PriceLowToHigh));
  });

  it("calls onChange when a different option is selected", async () => {
    const user = userEvent.setup();
    const mockOnChange = jest.fn();
    render(
      <SortDropdown value={SORT_ORDERS.Recommended} onChange={mockOnChange} />
    );

    const select = screen.getByRole("combobox");
    await user.selectOptions(select, String(SORT_ORDERS.PriceHighToLow));

    expect(mockOnChange).toHaveBeenCalledWith(SORT_ORDERS.PriceHighToLow);
    expect(mockOnChange).toHaveBeenCalledTimes(1);
  });
});
