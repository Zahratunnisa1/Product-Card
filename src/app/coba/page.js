'use client'
import ProductCard from "@/app/coba/product";
import { useEffect, useState } from "react";

export default function CobaPage() {
const [products, setProducts] = useState([]);

useEffect(()=> {
    async function fetchProducts() {
        const res = await fetch ("https://api.escuelajs.co/api/v1/products");
    

    const data = await res.json();
    console.log(data); 

      setProducts(data);
    }

    fetchProducts();
  }, []);

  return (
  <>
    <ul>
      {products.map((p) => (
      <ProductCard key={p.id} product={p} />
    ))}
    </ul>     
  </>
  );
}

