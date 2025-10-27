import styled from "styled-components";
import Image from "./Image";

const NavBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: black;
  padding: 16px;
`;

const Navbar = () => {
  return (
    <NavBar>
      <Image
        src="https://storagefiles.clo-set.com/public/connect/common/connect-desktop-header-bi.svg"
        alt="navImage"
        width={80}
        height={16}
      />
    </NavBar>
  );
};

export default Navbar;
