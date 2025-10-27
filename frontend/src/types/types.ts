type StateType = {
  loading: boolean;
  error: string;
  data: [];
};

type ProductData = {
  id: string;
  creator: string;
  imagePath: string;
  price: number;
  pricingOption: 0 | 1 | 2;
  title: string;
};

export enum PricingOption {
  PAID = 0,
  FREE = 1,
  VIEW_ONLY = 2,
}

export type { StateType, ProductData };
