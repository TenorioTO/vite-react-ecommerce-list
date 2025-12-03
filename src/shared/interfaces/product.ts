export interface ProductImageAttributes {
  imageAltText: string;
}

export interface ProductImage {
  externalId: string;
  url: string;
  priority: number;
  isDefault: boolean;
  attributes: ProductImageAttributes;
}

export interface ProductStockStatus {
  status: string;
}

export interface ProductPrice {
  currencyCode: string;
  priceIncTax: number;
  priceExcTax: number;
  isOnPromotion: boolean;
}

export interface ProductCategoryAncestor {
  slug: string;
  externalId: string;
  name: string;
  depth: number;
}

export interface ProductCategory {
  externalId: string;
  slug: string;
  name: string;
  isDefault: boolean;
  ancestors: ProductCategoryAncestor[];
}

export interface ProductBrandImageAttributes {
  imageAltText: string;
}

export interface ProductBrandImage {
  externalId: string;
  url: string;
  priority: number;
  isDefault: boolean;
  attributes: ProductBrandImageAttributes;
}

export interface ProductBrand {
  externalId: string;
  slug: string;
  name: string;
  brandImage: ProductBrandImage;
}

export interface Product {
  id: string;
  legacyId: string;
  legacyVariantId: string;
  cultureCode: string;
  isDefaultVariant: boolean;
  sku: string;
  productName: string;
  slug: string;
  averageRating: number;
  reviewsCount: number;
  questionsCount: number;
  image: ProductImage;
  stockStatus: ProductStockStatus;
  price: ProductPrice;
  attributes: Record<string, unknown>;
  defaultCategory: ProductCategory;
  brand: ProductBrand;
  score: number;
}

export interface ProductsResponse {
  products: Product[];
  pagination: Pagination;
  facets: Facets[];
}

export interface Pagination {
  from: number;
  size: number;
  total: number;
  sortType: number;
}

export interface Facets {
  identifier: string;
  displayName: string;
  priority: number;
  options: [
    {
      identifier: string;
      value: {
        gte: number;
        lte: number;
      };
      displayValue: string;
      productCount: number;
      priority: number;
    },
    {
      identifier: string;
      value: {
        gte: number;
        lte: number;
      };
      displayValue: string;
      productCount: number;
      priority: number;
    },
    {
      identifier: string;
      value: {
        gte: number;
        lte: number;
      };
      displayValue: string;
      productCount: number;
      priority: number;
    },
    {
      identifier: string;
      value: {
        gte: number;
        lte: number;
      };
      displayValue: string;
      productCount: number;
      priority: number;
    },
    {
      identifier: string;
      value: {
        gte: number;
        lte: number;
      };
      displayValue: string;
      productCount: number;
      priority: number;
    },
    {
      identifier: string;
      value: {
        gte: number;
        lte: number;
      };
      displayValue: string;
      productCount: number;
      priority: number;
    },
    {
      identifier: string;
      value: {
        gte: number;
        lte: number;
      };
      displayValue: string;
      productCount: number;
      priority: number;
    },
    {
      identifier: string;
      value: {
        gte: number;
        lte: number;
      };
      displayValue: string;
      productCount: number;
      priority: number;
    },
    {
      identifier: string;
      value: {
        gte: number;
      };
      displayValue: string;
      productCount: number;
      priority: number;
    }
  ];
  facetType: number;
}
