import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { CartContext } from "../context/cartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
     api
      .get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="px-4 sm:px-8 py-6">
      <h1
        className="text-center text-2xl font-semibold mb-6"
        style={{ color: "var(--c1)" }}
      >
        Products
      </h1>

      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          md:grid-cols-3 
          lg:grid-cols-4 
          gap-6
        "
      >
        {products.map((p) => (
          <div
            key={p.id}
            className="
              bg-white 
              border border-[var(--c3)] 
              rounded-2xl 
              p-4 
              shadow-sm 
              hover:shadow-md 
              transition 
              flex flex-col items-center
            "
          >
            <img
              src={p.image}
              alt={p.title}
              className="w-32 h-32 object-contain mb-3"
            />

            <h3 className="font-medium text-gray-800 text-center mb-1">
              {p.title}
            </h3>

            <p className="text-lg font-semibold" style={{ color: "var(--c1)" }}>
              ${p.price}
            </p>

            <button
              onClick={() => addToCart(p)}
              className="
                mt-4 
                bg-[var(--c1)] hover:bg-[var(--c2)] 
                text-white 
                py-2 px-4 
                rounded-xl 
                font-medium 
                transition
              "
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
