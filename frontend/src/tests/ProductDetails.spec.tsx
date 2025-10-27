import { render, screen } from "@testing-library/react";
import ProductsDetails from "../components/ProductsDetails";
import { ProductData } from "../types/types";

test("ProductsDetails", () => {
  const productData: ProductData = {
    id: "1",
    creator: "adam",
    imagePath: "https://src.com",
    price: 1,
    pricingOption: 0,
    title: "adam title",
  };

  render(<ProductsDetails key="" product={productData} />);

  expect(screen.getByText("adam title")).toBeInTheDocument();
  expect(screen.getByText("$1")).toBeInTheDocument();
  expect(screen.getByText("adam")).toBeInTheDocument();
  expect(screen.getByAltText("1")).toBeInTheDocument();
});
