import { useEffect, useState } from "react";
import { getAllProducts } from "../api/product.api";
import { trackEvent } from "../api/event.api";
import { Link } from "react-router-dom";
import Spinner from "../components/Spinner";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <Spinner />;

  if (error) {
    return (
      <div className="text-center mt-10 text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Products</h2>

      {products.length === 0 && (
        <p className="text-gray-500">No products found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link
            key={product._id}
            to={`/products/${product._id}`}
            onClick={() =>
              trackEvent({
                productId: product._id,
                eventType: "product_clicked",
              }).catch(() => {})
            }
          >
            <div className="bg-white rounded-xl shadow p-4 hover:shadow-xl hover:-translate-y-1 transition duration-200 cursor-pointer active:scale-95">
              
              <h3 className="text-lg font-semibold text-gray-800">
                {product.name}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {product.category}
              </p>

              <p className="text-green-600 font-bold mt-2">
                ₹{product.price}
              </p>

            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Products;