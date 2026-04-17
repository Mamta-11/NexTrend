import { useState, useEffect } from "react";
import axios from 'axios';
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); 
  const { searchItem } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Fetching data from API...");
        const res = await axios.get('https://fakestoreapi.com/products');
        setProducts(res.data);
      } catch (err) { 
        console.error("API Error details:", err); 
      } finally {
        setLoading(false); 
      }
    };
    fetchData();
  }, []);

  // Filter or search
  const filterProduct = products.filter((item) =>
    item.title.toLowerCase().includes((searchItem || "").toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-64 w-full">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-500 mb-4"></div>
        <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Loading Products...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 ">
      {filterProduct.length === 0 ? (
        <div className="text-center py-20">
          <h2 className="text-xl font-bold text-gray-400 uppercase tracking-widest">
            No products found
          </h2>
          <p className="text-gray-500 text-sm mt-2">Try searching for something else!</p>
        </div>
      ) : (<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filterProduct.map((item) => (
            <ProductCard key={item.id} productItem={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;