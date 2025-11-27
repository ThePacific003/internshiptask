// src/router/router.jsx
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/home"
import Login from "../pages/login"
import Products from "../pages/products";
import Cart from "../pages/cart";
import ProtectedRoute from "../middleware/protectedRoute";
import { AuthProvider} from "../context/authContext";
import { CartProvider } from "../context/cartContext";
export const router = createBrowserRouter([
  {
    element: (
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: "products", element: <Products /> },
      { path: "cart", element: <Cart /> },
    ],
  },

  {
    path: "/login",
    element: (
      <AuthProvider>
        <CartProvider>
          <Login />
        </CartProvider>
      </AuthProvider>
    ),
  },
]);