import { render, screen } from "@testing-library/react";
import Image from "../components/Image";

test("Image", () => {
  render(<Image src="https://src.com" alt="alt" width={16} height={16} />);

  expect(screen.getByAltText("alt")).toBeInTheDocument();
});
