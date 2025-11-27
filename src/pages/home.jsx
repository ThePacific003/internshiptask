import React from 'react'
import { NavLink } from 'react-router-dom';

const home = () => {
  return (
    <div className="px-6 py-10 max-w-6xl mx-auto">

      {/* Hero Section */}
      <section
        className="text-center py-12 text-white rounded-2xl shadow-lg"
        style={{
          background: "linear-gradient(to right, var(--c1), var(--c2))"
        }}
      >
        <h1 className="text-4xl font-extrabold mb-4">
          Welcome to Trendify Fashion 👗✨
        </h1>
        <p className="text-lg max-w-2xl mx-auto">
          Discover stylish clothing and accessories. Upgrade your look with
          premium outfits, trendy footwear and more!
        </p>
      </section>

      {/* Why Shop With Us */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4" style={{ color: "var(--c1)" }}>
          Why Shop With Us?
        </h2>

        <ul className="space-y-3 text-lg">
          <li className="flex items-center gap-2">
            <span className="text-xl" style={{ color: "var(--c1)" }}>✨</span>
            Latest arrivals every week
          </li>
          <li className="flex items-center gap-2">
            <span className="text-xl" style={{ color: "var(--c1)" }}>👜</span>
            Premium quality at affordable prices
          </li>
          <li className="flex items-center gap-2">
            <span className="text-xl" style={{ color: "var(--c1)" }}>🚚</span>
            Fast & secure delivery
          </li>
          <li className="flex items-center gap-2">
            <span className="text-xl" style={{ color: "var(--c1)" }}>💳</span>
            Easy returns & safe payment
          </li>
          <li className="flex items-center gap-2">
            <span className="text-xl" style={{ color: "var(--c1)" }}>🎁</span>
            Seasonal discounts & special offers
          </li>
        </ul>
      </section>

      {/* Call to Action */}
      <section
        className="mt-12 rounded-xl p-8 shadow-md"
        style={{
          background: "var(--c3)",
          color: "#fff"
        }}
      >
        <h2 className="text-2xl font-semibold mb-2">Start Shopping</h2>

        <p className="text-lg mb-4">
          Browse our categories and find your perfect style.  
          Use the navigation bar to explore products or check your cart.
        </p>

        <NavLink
          to="/products"
          className="inline-block mt-4 px-6 py-3 rounded-lg text-lg font-medium hover:opacity-90 transition"
          style={{ background: "var(--c1)", color: "#fff" }}
        >
          Browse Products
        </NavLink>
      </section>

    </div>
  );
}

export default home