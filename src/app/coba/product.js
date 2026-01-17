export default function ProductCard({ product }) {
  return (
    <li>
      <h3>{product.title}</h3>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category?.name}</p>
    </li>
  );
}

