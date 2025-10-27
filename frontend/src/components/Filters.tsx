import styled from "styled-components";

type FiltersProps = {
  priceChecked: boolean;
  freeChecked: boolean;
  viewOnlyChecked: boolean;
  onPaidCheckBoxToggle: (isChecked: boolean) => void;
  onFreeCheckBoxToogle: (isChecked: boolean) => void;
  onViewOnlyCheckBoxToggle: (isChecked: boolean) => void;
  onReset: () => void;
};

const Div = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  border-radius: 4px;
  background: black;
  margin-top: 16px;
  color: white;
  height: 50px;
`;

const PricingDiv = styled.div`
  margin-left: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Button = styled.button`
  color: white;
  padding: 8px;
  font-size: 10px;
  border: none;
  background: black;
  cursor: pointer;
  margin-right: 8px;
`;

const Paragrapgh = styled.p`
  font-size: 8px;
  color: white;
`;

const Checkbox = styled.input.attrs({ type: "checkbox" })`
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;

  width: 20px;
  height: 20px;
  background-color: grey;
  border: 2px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
  margin-left: 16px;
  margin-right: 8px;

  &:hover {
    background-color: #a0a0a0;
  }

  &:checked {
    background-color: #555;
    border-color: #555;
    position: relative;
  }

  &:checked::after {
    content: "";
    position: absolute;
    left: 6px;
    top: 2px;
    width: 5px;
    height: 10px;
    border: solid white;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #aaa;
  }
`;

const Label = styled.label`
  font-size: 12px;
`;

const Filters = (props: FiltersProps) => {
  const {
    priceChecked,
    freeChecked,
    viewOnlyChecked,
    onPaidCheckBoxToggle,
    onFreeCheckBoxToogle,
    onViewOnlyCheckBoxToggle,
    onReset,
  } = props;
  return (
    <Div>
      <PricingDiv>
        <Paragrapgh>Pricing Option</Paragrapgh>
        <Checkbox
          checked={priceChecked}
          onChange={(e) => onPaidCheckBoxToggle(e.target.checked)}
        />
        <Label>Paid</Label>
        <Checkbox
          checked={freeChecked}
          onChange={(e) => onFreeCheckBoxToogle(e.target.checked)}
        />
        <Label>Free</Label>
        <Checkbox
          checked={viewOnlyChecked}
          onChange={(e) => onViewOnlyCheckBoxToggle(e.target.checked)}
        />
        <Label>View Only</Label>
      </PricingDiv>
      <Button onClick={() => onReset()}>RESET</Button>
    </Div>
  );
};

export default Filters;
