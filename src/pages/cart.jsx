import { useContext, useEffect } from "react";
import { CartContext } from "../context/cartContext";
import { AuthContext } from "../context/authContext";

 const cart=() =>{
  const { cart, removeFromCart, increaseQty, decreaseQty, total } =
    useContext(CartContext);

  const{isLogged}=useContext(AuthContext)  

 

   return (
    <div className="px-4 sm:px-8 py-6">
      <h1
        className="text-2xl font-semibold mb-6"
        style={{ color: "var(--c1)" }}
      >
        Your Cart
      </h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="
              flex flex-col sm:flex-row 
              items-center sm:items-start 
              gap-4 sm:gap-6 
              bg-white 
              border border-[var(--c3)] 
              rounded-2xl 
              p-4 
              shadow-sm 
              hover:shadow-md 
              transition
            "
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-24 h-24 object-contain"
            />

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <h3 className="font-medium text-gray-800 mb-1">{item.title}</h3>

              <p
                className="text-lg font-semibold mb-2"
                style={{ color: "var(--c1)" }}
              >
                ${item.price}
              </p>

              {/* Quantity Controls */}
              <div className="flex justify-center sm:justify-start items-center gap-3 mt-2">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="
                    bg-gray-200 hover:bg-gray-300 
                    w-8 h-8 flex items-center justify-center 
                    rounded-lg text-lg font-bold
                  "
                >
                  -
                </button>

                <span className="text-base font-medium">{item.qty}</span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="
                    bg-gray-200 hover:bg-gray-300 
                    w-8 h-8 flex items-center justify-center 
                    rounded-lg text-lg font-bold
                  "
                >
                  +
                </button>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="
                  mt-4 
                  text-sm 
                  text-red-500 hover:text-red-600 
                  underline
                "
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <h2 className="text-xl font-bold mt-8">
        Total:{" "}
        <span style={{ color: "var(--c1)" }}>${total.toFixed(2)}</span>
      </h2>
    </div>
  );
}
export default cart
