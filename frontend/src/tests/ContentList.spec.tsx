import { render, screen } from "@testing-library/react";
import ContentList from "../components/ContentList";
import { ProductData } from "../types/types";

test("ContentList", () => {
  const props: ProductData[] = [
    {
      id: "1",
      creator: "adam",
      imagePath: "https://src.com",
      price: 1,
      pricingOption: 0,
      title: "adam title",
    },
    {
      id: "2",
      creator: "krish",
      imagePath: "https://src.com",
      price: 1,
      pricingOption: 1,
      title: "krish title",
    },
  ];
  render(<ContentList productsData={props} />);

  expect(screen.getByAltText("1")).toBeInTheDocument();
});
