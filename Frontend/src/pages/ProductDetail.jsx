import { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../api/product.api";
import { trackEvent } from "../api/event.api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const hasTracked = useRef(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);

        // 🔥 Track view (only once)
        if (!hasTracked.current) {
          trackEvent({
            productId: id,
            eventType: "product_viewed",
          }).catch(() => {});
          hasTracked.current = true;
        }

      } catch (err) {
        setError("Product not found ❌");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-10 text-gray-500">
        Loading product...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-10 text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow p-6">
      
      {/* 🔥 Title */}
      <h2 className="text-2xl font-bold mb-4">
        {product.name}
      </h2>

      {/* 🔥 Details */}
      <p className="text-gray-600 mb-2">
        Category: {product.category}
      </p>

      <p className="text-green-600 font-bold text-lg mb-6">
        ₹{product.price}
      </p>

      {/* 🔥 BUY BUTTON */}
      <button
        onClick={() => {
          trackEvent({
            productId: product._id,
            eventType: "product_purchased",
          }).catch(() => {});

          toast.success("Purchase recorded 🛒");
        }}
        className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition active:scale-95"
      >
        Buy Now
      </button>

      {/* 🔥 ADMIN EDIT */}
      {user?.role === "admin" && (
        <div className="mt-4 text-center">
          <Link
            to={`/products/edit/${product._id}`}
            className="text-blue-500 hover:underline"
          >
            Edit Product
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;