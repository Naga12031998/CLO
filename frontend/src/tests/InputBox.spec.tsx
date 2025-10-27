import { render, screen } from "@testing-library/react";
import InputBox from "../components/InputBox";

test("InputBox", () => {
  const onChange = jest.fn();

  render(<InputBox value="" onChange={onChange} />);

  expect(screen.getByAltText("search")).toBeInTheDocument();
});
