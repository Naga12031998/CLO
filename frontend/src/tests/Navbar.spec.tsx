import { render, screen } from "@testing-library/react";
import Navbar from "../components/Navbar";

test("Navbar", () => {
  render(<Navbar />);

  expect(screen.getByAltText("navImage")).toBeInTheDocument();
});
