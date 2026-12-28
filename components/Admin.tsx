"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export const Admin = () => {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("/products/crismastree.jpg");
  const [categoryId, setCategoryId] = useState("1");

  const API = "https://christems-backend.onrender.com/api/products";

  const loadProducts = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      const list = Array.isArray(data)
        ? data
        : data.products || data.data || [];
      setProducts(list);
    } catch (error) {
      console.error("Error loading products:", error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "admin") {
      router.push("/");
      return;
    }

    setIsAuthorized(true);
    loadProducts();
  }, [router]);

  const addProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        name,
        description: "Festive product",
        price: Number(price),
        category_id: Number(categoryId),
        image,
        Stock_quantity: 10,
        is_featured: true,
      }),
    });

    setName("");
    setPrice("");
    loadProducts();
  };

  const deleteProduct = async (id: number) => {
    const token = localStorage.getItem("token");
    await fetch(`${API}/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });
    if (selectedId === id) {
      setSelectedId(null);
    }
    loadProducts();
  };

  if (!isAuthorized) {
    return null;
  }

  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-[#991B1B] mb-6">
        Gomerry Admin Panel
      </h2>

      {/* نموذج إضافة منتج */}
      <form
        onSubmit={addProduct}
        className="flex flex-wrap gap-3 mb-8 bg-white p-4 rounded-2xl shadow-sm border border-amber-100"
      >
        <input
          type="text"
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="border border-gray-200 p-2.5 rounded-xl flex-1 text-sm"
        />
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="price"
          value={price}
          onChange={(e) => {
            const val = e.target.value;
            if (Number(val) >= 0 || val === "") {
              setPrice(val);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "-" || e.key === "e") {
              e.preventDefault();
            }
          }}
          required
          className="border border-gray-200 p-2.5 rounded-xl w-28 text-sm"
        />
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="border border-gray-200 p-2.5 rounded-xl text-sm"
        >
          <option value="1">Christmas Trees</option>
          <option value="2">Ornaments</option>
          <option value="3">Gift Boxes</option>
          <option value="4">Festive Decor</option>
        </select>
        <input
          type="text"
          placeholder="image"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="border border-gray-200 p-2.5 rounded-xl text-sm"
        />
        <button
          type="submit"
          className="bg-[#C81E1E] text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-red-800 transition cursor-pointer"
        >
          add
        </button>
      </form>

      {/* قائمة المنتجات */}
      <div className="space-y-3">
        {products.map((item) => {
          const isSelected = selectedId === item.id;

          return (
            <div
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`flex items-center justify-between bg-white p-4 rounded-2xl transition-all duration-300 cursor-pointer border-2 ${
                isSelected
                  ? "border-[#FF1E1E] shadow-[0_0_20px_rgba(255,30,30,0.55)]"
                  : "border-amber-100 shadow-sm hover:border-red-200"
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 object-contain rounded-lg bg-amber-50 p-1"
                />
                <div>
                  <h3 className="font-bold text-gray-900">{item.name}</h3>
                  <span className="text-[#C81E1E] font-semibold text-sm">
                    ${item.price}
                  </span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteProduct(item.id);
                }}
                className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl text-sm font-medium transition cursor-pointer"
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Admin;
