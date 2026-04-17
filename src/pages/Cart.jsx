import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";

const Cart = () => {
  const { cart, addToCart, removeFromCart, clearCart } = useCart(); 
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);
  const discount = subtotal * 0.10; // 
  const shipping = subtotal > 100 || subtotal === 0 ? 0 : 15; 
  const finalTotal = subtotal - discount + shipping;

  const handlePlaceOrder = () => {
    alert(`Order Placed! \nTotal Amount: $${finalTotal.toFixed(2)}`);
    clearCart();
    navigate("/");
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen p-6 text-center">
        <div className="bg-gray-100 p-6 rounded-full mb-4">
          <ShoppingBag size={50} className="text-gray-400" />
        </div>
        <h2 className="text-2xl font-black text-gray-800">Your cart is empty!</h2>
        <p className="text-gray-500 mt-2">you haven't added anything yet.</p>
        <button 
          onClick={() => navigate("/")} 
          className="mt-6 bg-amber-500 text-white px-8 py-3 rounded-2xl font-bold shadow-lg hover:bg-amber-600 transition-all"
        >
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-10">
      <button 
        onClick={() => navigate('/')}
        className="mb-6 flex items-center gap-2 text-gray-500 hover:text-amber-600 font-bold transition-colors"
      >
        <ArrowLeft size={24} />
        <span className="text-sm uppercase tracking-widest">Back</span>
      </button>

      <h1 className="text-3xl md:text-4xl font-black mb-8 tracking-tighter text-gray-900">Shopping Cart</h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-100 pb-6 gap-4">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <img src={item.image} className="w-20 h-20 md:w-24 md:h-24 object-contain bg-gray-50 p-3 rounded-2xl" alt={item.title} />
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 line-clamp-1 w-40 md:w-64">{item.title}</h3>
                <p className="text-amber-600 font-black">${item.price}</p>
              </div>
            </div>

            {/*  Quantity and Subtotal */}
            <div className="flex items-center justify-between w-full sm:w-auto gap-8">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                <button 
                  className="px-4 py-2 bg-gray-50 hover:bg-gray-100 font-bold text-gray-600 transition-colors" 
                  onClick={() => removeFromCart(item.id)}>
                    -</button>
                <span className="px-4 font-black text-gray-900">{item.quantity || 1}</span>
                <button 
                  className="px-4 py-2 bg-gray-50 hover:bg-gray-100 font-bold text-gray-600 transition-colors" 
                  onClick={() => addToCart(item)}
                >+</button>
              </div>
              <p className="font-black text-gray-900 text-lg w-24 text-right">
                ${(item.price * (item.quantity || 1)).toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 md:p-10 bg-white border border-gray-100 rounded-[2rem] md:rounded-[3rem] shadow-2xl">
        <div className="space-y-4 mb-8 border-b border-gray-50 pb-8">
          <div className="flex justify-between text-gray-500 font-bold text-xs uppercase tracking-widest">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-green-600 font-bold text-xs uppercase tracking-widest">
            <span>Discount (10% OFF)</span>
            <span>-${discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-500 font-bold text-xs uppercase tracking-widest">
            <span>Shipping</span>
            <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-center sm:text-left">
            <h2 className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">Total Payable</h2>
            <span className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter">${finalTotal.toFixed(2)}</span>
          </div>

          <button 
            onClick={handlePlaceOrder}
            className="w-full sm:w-auto bg-gray-900 hover:bg-amber-600 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl transition-all active:scale-95" >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;