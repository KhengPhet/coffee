import React, { useState } from "react";
import { IoSearch } from "react-icons/io5";
import Cart from "./Cart";

const categories = ["All Category", "Coffee", "Tea"];

const products = [
  {
    id: 1,
    name: "Ice Latte",
    image:
      "https://www.forkinthekitchen.com/wp-content/uploads/2022/07/220629.iced_.latte_.vanilla-8882.jpg",
    price: 2.5,
    category: "Coffee",
  },
  {
    id: 2,
    name: "Hot Latte",
    image:
      "https://134081240.cdn6.editmysite.com/uploads/1/3/4/0/134081240/N6QQAT2N5MYACH3UH25KBC7X.jpeg",
    price: 2.3,
    category: "Coffee",
  },
  {
    id: 3,
    name: "Green Tea",
    image:
      "https://thaicaliente.com/wp-content/uploads/2024/08/thai-green-tea-feature.jpg",
    price: 2.0,
    category: "Tea",
  },
  {
    id: 4,
    name: "Milk Tea",
    image:
      "https://thriftyjinxy.com/wp-content/uploads/2016/04/honey-bubble-tea.jpg",
    price: 2.2,
    category: "Tea",
  },
];

const ViewOrders = ({addToCart}) => {
  const [category, setCategory] = useState("All Category");
  const [search, setSearch] = useState("");

  // 🔍 CATEGORY + SEARCH FILTER
  const filterProducts = products.filter((p) => {
    const matchCategory =
      category === "All Category" || p.category === category;

    const matchSearch = p.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div>
      {/* SEARCH */}
      <div className="relative w-full mb-4">
        <IoSearch
          className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2"
          size={20}
        />
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full py-2 pl-10 pr-4 border rounded-lg focus:ring-2 focus:ring-orange-400"
        />
      </div>

      {/* CATEGORY MENU */}
      <div className="flex gap-2 mb-4">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-full text-sm
              ${
                category === c
                  ? "bg-orange-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* PRODUCTS */}
      <h1 className="mb-3 text-xl font-bold">{category}</h1>

      {filterProducts.length === 0 ? (
        <p className="text-gray-400">No products found</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
          {filterProducts.map((item) => (
            <Cart key={item.id} item={item} onAdd={() => addToCart(item)}/>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewOrders;
