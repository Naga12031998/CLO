import { ProductData } from "../types/types";
import styled from "styled-components";
import ProductsDetails from "./ProductsDetails";

type ContentListProps = {
  productsData: ProductData[];
};

const Wrapper = styled.div`
  margin: 16px 0;
  width: 100%;
`;

const ProductGrid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(4, 1fr); /* Default: 4 columns */
  width: 100%;
  box-sizing: border-box;
  padding: 16px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr); /* Below 1200px: 3 columns */
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr); /* Below 768px: 2 columns */
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(1, 1fr); /* Below 480px: 1 column */
  }
`;

const ContentList = (props: ContentListProps) => {
  const { productsData } = props;

  return (
    <Wrapper>
      <ProductGrid>
        {productsData.map((product: ProductData) => (
          <ProductsDetails key={product.id} product={product} />
        ))}
      </ProductGrid>
    </Wrapper>
  );
};

export default ContentList;
