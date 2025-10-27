import { render, screen } from "@testing-library/react";
import Filters from "../components/Filters";

test("Filters", () => {
  const onPaidCheckBoxToggle = jest.fn();
  const onFreeCheckBoxToogle = jest.fn();
  const onViewOnlyCheckBoxToggle = jest.fn();
  const onReset = jest.fn();

  render(
    <Filters
      priceChecked={false}
      freeChecked={false}
      viewOnlyChecked={false}
      onPaidCheckBoxToggle={onPaidCheckBoxToggle}
      onFreeCheckBoxToogle={onFreeCheckBoxToogle}
      onViewOnlyCheckBoxToggle={onViewOnlyCheckBoxToggle}
      onReset={onReset}
    />
  );

  expect(screen.getByText("Pricing Option")).toBeInTheDocument();
  expect(screen.getByText("Paid")).toBeInTheDocument();
  expect(screen.getByText("Free")).toBeInTheDocument();
  expect(screen.getByText("View Only")).toBeInTheDocument();
  expect(screen.getByText("RESET")).toBeInTheDocument();
});
