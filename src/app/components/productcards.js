export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4 group">
      {/* Image */}
      <div className="overflow-hidden rounded-lg">
        <img
          src={product.images[0]}
          alt={product.title}
          className="h-48 w-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="mt-4 space-y-2">
        <h3 className="text-lg font-semibold line-clamp-1">
          {product.title}
        </h3>

        <p className="text-sm text-gray-500">
          {product.category?.name}
        </p>

        <p className="text-xl font-bold text-blue-600">
          ${product.price}
        </p>

        {/* Buttons */}
        <div className="flex gap-2 pt-2">
          <button className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
            View Details
          </button>
          <button className="flex-1 bg-gray-200 py-2 rounded-lg hover:bg-gray-300 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
