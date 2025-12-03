import { render, screen } from "@testing-library/react";
import { Card } from "../Card";
import type { Product } from "../../shared/interfaces/product";

describe("Card Component", () => {
  const mockProduct: Product = {
    id: "1",
    legacyId: "legacy-1",
    legacyVariantId: "variant-1",
    cultureCode: "en-GB",
    isDefaultVariant: true,
    sku: "TEST-SKU-001",
    productName: "Test Product",
    slug: "test-product",
    averageRating: 4.5,
    reviewsCount: 10,
    questionsCount: 2,
    image: {
      externalId: "img-1",
      url: "image.jpg",
      priority: 1,
      isDefault: true,
      attributes: {
        imageAltText: "Test Product Image",
      },
    },
    stockStatus: {
      status: "In Stock",
    },
    brand: {
      externalId: "brand-1",
      slug: "test-brand",
      name: "Test Brand",
      brandImage: {
        externalId: "brand-img-1",
        url: "brand.jpg",
        priority: 1,
        isDefault: true,
        attributes: {
          imageAltText: "Test Brand Logo",
        },
      },
    },
    price: {
      currencyCode: "GBP",
      priceIncTax: 99.99,
      priceExcTax: 83.32,
      isOnPromotion: false,
    },
    attributes: {},
    defaultCategory: {
      externalId: "cat-1",
      slug: "test-category",
      name: "Test Category",
      isDefault: true,
      ancestors: [],
    },
    score: 100,
  };

  it("renders product information correctly", () => {
    render(<Card product={mockProduct} />);

    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText(/4.5/)).toBeInTheDocument();
    expect(screen.getByText(/£99.99/)).toBeInTheDocument();
  });

  it("displays product image with correct alt text", () => {
    render(<Card product={mockProduct} />);

    const productImage = screen.getByAltText("Test Product Image");
    expect(productImage).toBeInTheDocument();
    expect(productImage).toHaveAttribute("src", "image.jpg");
  });

  it("displays brand logo when available", () => {
    render(<Card product={mockProduct} />);

    const brandImage = screen.getByAltText("Test Brand Logo");
    expect(brandImage).toBeInTheDocument();
    expect(brandImage).toHaveAttribute("src", "brand.jpg");
  });

  it('shows "On Sale!" when product is on promotion', () => {
    const promotionProduct = {
      ...mockProduct,
      price: {
        ...mockProduct.price,
        isOnPromotion: true,
      },
    };

    render(<Card product={promotionProduct} />);

    expect(screen.getByText("On Sale!")).toBeInTheDocument();
  });

  it('does not show "On Sale!" when product is not on promotion', () => {
    render(<Card product={mockProduct} />);

    expect(screen.queryByText("On Sale!")).not.toBeInTheDocument();
  });
});
