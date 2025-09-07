import React from "react";

const ProductCard = ({ product }) => {
  const extra =
    product.extra_data && Object.keys(product.extra_data).length > 0 ? (
      Object.entries(product.extra_data).map(([key, value]) => (
        <p key={key} className="text-sm text-gray-600">
          <span className="font-semibold capitalize">{key}:</span> {value}
        </p>
      ))
    ) : (
      <p className="text-sm text-gray-500">No extra details</p>
    );

  return (
    <div className="border p-4 rounded-lg shadow hover:shadow-lg transition-shadow bg-white">
      <h2 className="font-bold text-lg mb-2">{product.name}</h2>
      <p className="text-blue-600 font-semibold mb-1">
        Price: ${product.price}
      </p>
      <p className="text-gray-700 mb-2">{product.description}</p>

      <div className="mt-2">
        <h3 className="font-semibold text-gray-800">Details:</h3>
        {extra}
      </div>

      <p className="mt-3 text-sm text-gray-500">
        Category: {product.category?.name ?? "Uncategorized"}
      </p>
    </div>
  );
};

export default ProductCard;
