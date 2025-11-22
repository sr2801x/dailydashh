import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        productId: product._id,
        name: product.name,
        price: product.discountedPrice || product.price,
        quantity: 1,
        total: product.discountedPrice || product.price,
        image: product.image,
      })
    );
    toast.success('Added to cart!');
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow overflow-hidden">
      <div className="relative overflow-hidden h-48 bg-gray-100">
        <img
          src={product.image || 'https://via.placeholder.com/200'}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform"
        />
        {product.discountedPrice && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
            -{Math.round((1 - product.discountedPrice / product.price) * 100)}%
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-800 truncate">{product.name}</h3>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">{product.description}</p>

        <div className="flex items-center gap-2 mt-2">
          <FiStar size={16} className="text-yellow-400 fill-yellow-400" />
          <span className="text-sm text-gray-600">{product.rating || 0}</span>
          <span className="text-xs text-gray-500">({product.reviews || 0})</span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
            {product.discountedPrice && (
              <span className="text-gray-400 line-through text-sm">₹{product.price}</span>
            )}
            <span className="text-lg font-bold text-blue-600">
              ₹{product.discountedPrice || product.price}
            </span>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.isAvailable}
            className={`p-2 rounded-full transition-colors ${
              product.isAvailable
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <FiShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
