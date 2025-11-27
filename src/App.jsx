// src/App.jsx
import { Outlet } from "react-router-dom";
// import { authProvider } from "./context/authContext";
// import { cartProvider } from "./context/cartContext";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./context/authContext";
import { CartProvider } from "./context/cartContext";
import Footer from "./components/Footer";

export default function App() {
  return (
     <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
      <Footer />
    </>
  );
}
