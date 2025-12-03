import type { ProductsListingPayload } from "../../interfaces/productsListingPayload";

const API_KEY = import.meta.env.VITE_API_KEY;

export const getProducts = async (payload: ProductsListingPayload) => {
  const res = await fetch(
    `https://spanishinquisition.victorianplumbing.co.uk/interviews/listings?apikey=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );
  return res.json();
};
