import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts } from "../utils/product";

export default function CategoryPage() {
  const { name } = useParams();
  const categoryName = name ? decodeURIComponent(name) : "";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [categoryName]);

  if (loading) return <p className="container status">Đang tải sản phẩm...</p>;
  if (error) return <p className="container status error">{error}</p>;

  const filtered = filterProducts(products, { category: categoryName || undefined });

  return (
    <>
      <div className="container" style={{ marginBottom: 16 }}>
        <Link to="/">← Về trang chủ</Link>
      </div>
      <ProductList title={`Danh mục: ${categoryName}`} items={filtered} />
    </>
  );
}