import axios from 'axios';
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext';
import { ArrowLeft } from 'lucide-react'; 

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`)
        setProduct(res.data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchProduct()
  }, [id])

  if (!product) return (
    <div className="h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen p-4 md:p-10 bg-gray-50/30 flex items-center justify-center">
     
      <div className="max-w-6xl w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row p-6 md:p-10 gap-8 md:gap-16 border border-gray-100">
        
        {/* Left side: Image Section */}
        <div className="w-full md:w-1/2 bg-amber-50/50 rounded-[1.5rem] p-6 md:p-12 flex items-center justify-center min-h-[300px] md:min-h-[500px]">
          <img 
            src={product.image} 
            className="max-h-[250px] md:max-h-[400px] object-contain drop-shadow-2xl mix-blend-multiply hover:scale-105 transition-transform duration-500" 
            alt={product.title}
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col py-2">
        
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-amber-600 font-bold text-xs mb-6 hover:translate-x-[-4px] transition-transform w-fit uppercase tracking-widest">
            <ArrowLeft size={16} /> BACK TO PRODUCTS
          </button>
          
          <h1 className="text-2xl md:text-4xl font-black text-gray-900 leading-tight">
            {product.title}
          </h1>
          
          <div className="mt-4 bg-amber-100 text-amber-700 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest w-fit">
            {product.category}
          </div>
          
          <p className="mt-8 text-gray-500 text-base md:text-lg leading-relaxed font-medium">
            {product.description}
          </p>

          <div className="mt-auto pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-gray-50">
            <div className="text-center sm:text-left">
              <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest block mb-1">Price</span>
              <span className="text-4xl font-black text-gray-900">${product.price}</span>
            </div>
            
            <button 
              className="w-full sm:w-auto bg-gray-900 hover:bg-black text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.15em] shadow-xl transition-all active:scale-95" 
              onClick={() => addToCart(product)} >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails;