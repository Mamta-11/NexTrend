import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ productItem }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  if (!productItem) return null;
  const originalPrice = (productItem.price * 1.2).toFixed(2);

  return (
    <div 
      onClick={() => navigate(`/product/${productItem.id}`)}
      className="group cursor-pointer bg-amber-50 border border-gray-100 rounded-2xl p-4 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col h-full min-h-[400px]">
      <div className="flex justify-between items-start mb-2">
        <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider">
          20% OFF
        </span>
      </div>

      <div className="h-44 w-full flex items-center justify-center mb-4 bg-gray-50/50 rounded-xl p-4">
        <img 
          src={productItem.image} 
          className="h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" 
          alt={productItem.title} 
        />
      </div>

      <div className="flex flex-col flex-grow">
        <h2 className="font-bold text-gray-800 line-clamp-1 group-hover:text-amber-600 transition-colors">
          {productItem.title}
        </h2>
        <p className="text-xs text-gray-500 line-clamp-2 mt-2 leading-relaxed">
          {productItem.description}
        </p>
      </div>

      <div className="mt-4 flex items-end justify-between border-t border-gray-50 pt-4">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 line-through font-bold">${originalPrice}</span>
          <span className="text-xl font-black text-gray-900">${productItem.price}</span>
        </div>
        <button 
          className="bg-gray-900 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all active:scale-90 shadow-md"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(productItem);
          }} > Add
        </button>
      </div>
    </div>
  );
};

export default ProductCard;