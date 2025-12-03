import type { Product } from "../shared/interfaces/product";

export const Card = ({ product }: { product: Product }) => {
  return (
    <div className="rounded-lg shadow m-2 w-full h-full flex flex-col bg-white">
      <div className="mb-4">
        <img
          src={product.image.url}
          alt={product.image.attributes.imageAltText}
          className=" w-full h-auto rounded-t-lg"
        />

        <hr className="border-gray-300" />
      </div>

      <div className="h-6 px-3">
        <span className="text-yellow-500">⭐ {product.averageRating}</span>
      </div>

      <div className="p-3 flex flex-col gap-2 flex-1 ">
        {product.brand.brandImage.url && (
          <img
            className="w-18 h-auto"
            src={product.brand.brandImage.url}
            alt={product.brand.brandImage.attributes.imageAltText}
          />
        )}

        <h2>{product.productName}</h2>

        {product.price.isOnPromotion && (
          <p className="text-red-500 font-semibold mt-1">On Sale!</p>
        )}

        <p className="mt-auto">
          Price: <span className="font-bold">£{product.price.priceIncTax}</span>
        </p>
      </div>
    </div>
  );
};
