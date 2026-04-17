import { createContext, useState , useContext, useEffect} from "react";

const CartContext=createContext()

export const CartProvider=({children})=>{
    const [cart, setCart]=useState(()=>{
      const saveCart=localStorage.getItem("myCart")
      return saveCart? JSON.parse(saveCart):[]
    });
    const [searchItem, setSearchItem]=useState("")

    useEffect(()=>{
      localStorage.setItem("myCart", JSON.stringify(cart))
    },[cart])

    const addToCart=(product)=>{
        setCart((prevCart)=>{
            const isExist=prevCart.find((item)=>item.id===product.id)
            if (isExist) {
                return prevCart.map((item) =>
                  item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item 
      );}
        return [...prevCart, { ...product, quantity: 1 }];}
    )}

    const removeFromCart = (productId) => {
  setCart((prevCart) => {
    const existingItem = prevCart.find(item => item.id === productId);
    if (existingItem.quantity === 1) {
      return prevCart.filter(item => item.id !== productId);
    }
    return prevCart.map((item) =>
      item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
    );
  });
};

const clearCart = () => {
  setCart([]);
  localStorage.removeItem("myCart"); 
};
    return(
    <CartContext.Provider value={{cart, addToCart, removeFromCart, searchItem, setSearchItem, clearCart}}>
        {children}
    </CartContext.Provider>
)
}
export const useCart=()=>useContext(CartContext)
