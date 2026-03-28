import { Link } from "react-router-dom";
import { trackEvent } from "../api/event.api";

const ProductCard = ({ product }) => {
  const handleClick = () => {
    trackEvent({
      productId: product._id,
      eventType: "product_clicked",
    }).catch(() => {});
  };

  return (
    <Link to={`/products/${product._id}`} onClick={handleClick}>
      <div className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition duration-200 cursor-pointer">
        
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
  );
};

export default ProductCard;