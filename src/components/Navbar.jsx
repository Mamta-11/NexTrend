import React from 'react'
import { Search, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const { cart, searchItem, setSearchItem } = useCart();

  const cartTotalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);

  return (
    <nav className='bg-amber-100 shadow-sm w-full sticky top-0 z-50 border-b border-gray-100'>
      <div className='max-w-7xl mx-auto flex items-center justify-between p-4 gap-4'>
        <Link to="/" className='text-xl md:text-2xl font-black text-amber-600 tracking-tighter shrink-0'>
            NexTrend
        </Link>

        <div className='hidden lg:flex gap-8 font-bold text-[13px] uppercase tracking-widest text-gray-600'>
          <Link to="/category/men's clothing" className='hover:text-amber-600 transition-colors'>Men</Link>
          <Link to="/category/women's clothing" className='hover:text-amber-600 transition-colors'>Women</Link>
          <Link to="/category/jewelery" className='hover:text-amber-600 transition-colors'>Jewelry</Link>
          <Link to="/category/electronics" className='hover:text-amber-600 transition-colors'>Electronics</Link>
        </div>

        <div className='flex items-center gap-4 flex-grow justify-end md:flex-grow-0'>
          <div className='relative hidden sm:block'>
            <input 
              type="text" 
              placeholder="Search products..." 
              className='bg-gray-50 border border-gray-200 rounded-full px-4 py-2 pl-10 outline-none w-40 md:w-64 text-sm focus:border-amber-400 focus:bg-white transition-all' 
              value={searchItem} 
              onChange={(e) => setSearchItem(e.target.value)} 
            />
            <Search size={16} className='absolute left-3 top-2.5 text-gray-400'/>
          </div>

          <div className='relative'>
            <Link to="/cart">
              <div className='bg-gray-50 p-2.5 rounded-xl hover:bg-amber-100 transition-all border border-gray-100'>
                <ShoppingCart size={22} className='text-gray-700' />
              </div>
              {cartTotalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-[10px] font-black h-5 w-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                  {cartTotalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
      <div className='sm:hidden px-4 pb-4'>
        <div className='relative'>
          <input 
            type="text" 
            placeholder="Search products..." 
            className='bg-gray-50 border border-gray-200 rounded-full px-4 py-2 pl-10 outline-none w-full text-sm' 
            value={searchItem} 
            onChange={(e) => setSearchItem(e.target.value)} 
          />
          <Search size={16} className='absolute left-3 top-2.5 text-gray-400'/>
        </div>
      </div>
    </nav>
  )
}

export default Navbar