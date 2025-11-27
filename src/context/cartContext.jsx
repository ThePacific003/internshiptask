// src/context/CartContext.jsx
import { createContext, useState, useEffect,useContext } from "react";
import { AuthContext } from "./authContext";
import { useNavigate } from "react-router-dom";

export const CartContext = createContext();


export const CartProvider = ({ children }) => {
  const {user,token}=useContext(AuthContext);


// SAFE JSON PARSE
  const safeParse = (data) => {
    try {
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  };

// Load cart for logged user
  const [cart, setCart] = useState(() => {
    if (!user) return [];
    return safeParse(localStorage.getItem(`cart_${user.id}`));
  });




  const {isLogged}=useContext(AuthContext)
  const navigate=useNavigate()


  // Save cart to local storage whenever it changes
  // useEffect(() => {
  //   localStorage.setItem("cart", JSON.stringify(cart));
    
  // }, [cart]);

  // When user logs in → load his cart
  useEffect(() => {
    if (!user ) {
      setCart([]);
      return;
    }

    const storedCart = safeParse(localStorage.getItem(`cart_${user.id}`));
    setCart(storedCart);
  }, [user]);


  // Whenever cart changes → save to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(`cart_${user.id}`, JSON.stringify(cart));
    }
  }, [cart, user]);
 

 
  // Add item to cart
  const addToCart = (product) => {
    if(isLogged){
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  
}else{
  navigate("/login")
}
  }

  // Remove item completely
  const removeFromCart = (id) => {
    if(isLogged){
    setCart((prev) => prev.filter((item) => item.id !== id));
  }
  else{
    navigate("/login")
  }
}

  // Increase quantity
  const increaseQty = (id) => {
    if(isLogged){
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  }
  else{
    navigate("/login")
  }
}

  // Decrease quantity
  const decreaseQty = (id) => {
    if(isLogged){
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  }else{
    navigate("/login")
  }
}

  const clearCart=()=>{
    setCart([]);
     if (user) {
    localStorage.removeItem(`cart_${user.id}`);
  }
  }
  // Calculate total price
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        total,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
