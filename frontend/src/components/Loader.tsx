import styled from "styled-components";

const LoaderWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  width: 100vw;
  font-size: 24px;
`;

const Loader = () => {
  return <LoaderWrapper>Loading...</LoaderWrapper>;
};

export default Loader;
