export const SORT_ORDERS = {
  Recommended: 1,
  PriceLowToHigh: 2,
  PriceHighToLow: 3,
  LargestDiscount: 4,
};
export type SortOrder = (typeof SORT_ORDERS)[keyof typeof SORT_ORDERS];
