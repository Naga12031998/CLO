import styled from "styled-components";
import Image from "./Image";

type InputBoxProps = {
  value: string;
  onChange: (value: string) => void;
};

const Div = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  border-radius: 4px;
  background: #303030;
`;

const Input = styled.input`
  display: flex;
  width: 100%;
  align-items: center;
  height: 56px;
  background-color: #303030;
  border: none;
  margin-left: 8px;
  color: white;
  outline: none;

  &:focus,
  &:focus-visible {
    outline: none;
    border: none;
    box-shadow: none;
  }
  &::placeholder {
    color: #ccc;
    opacity: 1;
    font-weight: 800;
    font-size: 16px;
  }
`;

const ImageWrapper = styled.div`
  margin-right: 8px;
`;

const InputBox = (props: InputBoxProps) => {
  const { value, onChange } = props;

  return (
    <Div>
      <Input
        placeholder="Find the Items you're looking for"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <ImageWrapper>
        <Image
          src="https://icon-library.com/images/search-icon-white-png/search-icon-white-png-11.jpg"
          alt="search"
          width={16}
          height={16}
        />
      </ImageWrapper>
    </Div>
  );
};

export default InputBox;
