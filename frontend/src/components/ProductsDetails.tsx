import { ProductData, PricingOption } from "../types/types";
import Image from "./Image";
import styled from "styled-components";

type ProductsDetailsProps = {
  key: string;
  product: ProductData;
};

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const Div = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 8px;
`;

const Title = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

const Creator = styled.p`
  font-size: 12px;
  font-weight: 500;
  margin-top: 8px;
`;

const Price = styled.h2`
  margin: 0;
`;

const ProductsDetails = (props: ProductsDetailsProps) => {
  const { product } = props;
  const { creator, imagePath, price, id, pricingOption, title } = product;

  const getText = () => {
    switch (pricingOption) {
      case PricingOption.FREE:
        return "FREE";
      case PricingOption.VIEW_ONLY:
        return "View Only";
      default:
        return `$${price}`;
    }
  };

  return (
    <Wrapper>
      <Image
        src={imagePath}
        alt={id}
        width="100%"
        height="auto"
        borderRadius={8}
      />
      <Div>
        <div>
          <Title>{title}</Title>
          <Creator>{creator}</Creator>
        </div>
        <Price>{getText()}</Price>
      </Div>
    </Wrapper>
  );
};

export default ProductsDetails;
