import type { Product } from "../shared/interfaces/product";
import { Card } from "./Card";
import type { ProductsListingPayload } from "../shared/interfaces/productsListingPayload";
import { useProducts } from "../shared/service/hooks/useProducts";

const initialPayload: Omit<ProductsListingPayload, "sort"> = {
  query: "toilets",
  pageNumber: 0,
  size: 9,
  additionalPages: 0,
};

export const ProductList = ({ sort }: { sort: number }) => {
  const payload: ProductsListingPayload = {
    ...initialPayload,
    sort,
  };
  const { data, isLoading, isError } = useProducts(payload);

  if (isLoading) return <div>Loading products…</div>;
  if (isError) return <div>Something went wrong loading products.</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 items-stretch">
      {data?.products.map((product: Product, index: number) => (
        <Card key={`${product.id}-${index}`} product={product} />
      ))}
    </div>
  );
};

ProductList.displayName = "ProductList";
