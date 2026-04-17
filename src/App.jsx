import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProductDetails from "./components/ProductDetails"
import Cart from "./pages/Cart"
import CategoryPage from './pages/CategoryPage'
function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/product/:id" element={<ProductDetails/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/category/:categoryName" element={<CategoryPage />} />

    </Routes>
    </BrowserRouter>

   
  )
}

export default App
