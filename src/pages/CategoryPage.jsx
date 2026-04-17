import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard"; // 👈 Naya UI component import kiya

const CategoryPage = () => {
    const { categoryName } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategoryProducts = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`https://fakestoreapi.com/products/category/${categoryName}`);
                setProducts(res.data);
            } catch (err) {
                console.log("Error fetching category:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCategoryProducts();
    }, [categoryName]);

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                        <Link to="/" className="hover:text-amber-600 transition-colors">Home</Link>
                        <span>/</span>
                        <span className="capitalize text-gray-900 font-medium">{categoryName}</span>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <h1 className="text-4xl font-black text-gray-900 capitalize tracking-tight">
                            {categoryName}
                        </h1>
                        <p className="text-gray-500 font-medium">
                            Showing <span className="text-gray-900">{products.length}</span> Products
                        </p>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-10">
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
                    </div>
                ) : products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map(item => (
                            <ProductCard key={item.id} productItem={item} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <h2 className="text-2xl font-bold text-gray-400">No products found in this category.</h2>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryPage;