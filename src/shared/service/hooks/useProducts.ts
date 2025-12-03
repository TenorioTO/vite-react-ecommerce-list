import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/getProducts";
import type { ProductsListingPayload } from "../../interfaces/productsListingPayload";
import type { ProductsResponse } from "../../interfaces/product";

export const useProducts = (payload: ProductsListingPayload) => {
  return useQuery<ProductsResponse, Error>({
    queryKey: ["products", payload?.query, payload?.pageNumber, payload?.sort],
    queryFn: () => getProducts(payload),
  });
};
