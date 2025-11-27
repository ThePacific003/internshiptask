// src/components/Navbar.jsx
import { Link,NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/cartContext";
import { AuthContext } from "../context/authContext";
import { LocateFixed, LogIn, ShoppingCart } from "lucide-react";
export default function Navbar() {
  const { cart } = useContext(CartContext);
  const { token, logout } = useContext(AuthContext);

  return (
    <nav
      className="
        sticky top-0 z-50 
        bg-white 
        border-b border-[var(--c3)] 
        shadow-sm 
        px-4 sm:px-8 py-3 
        flex items-center justify-between
      "
    >
      {/* Left Section */}
      <div className="flex gap-4 sm:gap-6 font-medium">
        <NavLink
          to="/"
          className="text-gray-700 hover:text-[var(--c1)] transition"
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          className="text-gray-700 hover:text-[var(--c1)] transition"
        >
          Products
        </NavLink>

        <NavLink
          to="/cart"
          className="text-gray-700 hover:text-[var(--c1)] transition inline-block relative"
        >
          <ShoppingCart 
           size={24}
            className="text-gray-700 hover:text-[var(--c1)] transition"
          />           
          {cart.length > 0 && (
            <span
              className="
                absolute -top-2 -right-2 
                bg-[var(--c1)] text-white 
                text-xs font-semibold 
                rounded-full 
                w-5 h-5 
                flex items-center justify-center
              "
            >
              {cart.length}
            </span>
          )}

        </NavLink>
      </div>

      {/* Right Section */}
      <div>
        {token ? (
          <button
            onClick={logout}
            className="
              bg-[var(--c1)] hover:bg-[var(--c2)] 
              text-white px-4 py-1.5 
              rounded-lg transition font-medium
              hover:cursor-pointer
            "
          >
            Logout
          </button>
        ) : (
          <NavLink
            to="/login"
            className="
              bg-[var(--c1)] hover:bg-[var(--c2)] 
              text-white px-4 py-1.5 
              rounded-lg transition font-medium
            "
          >
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
}