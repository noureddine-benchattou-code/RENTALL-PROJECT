// Annonces.jsx
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import {
  setSearch,
  setCity,
  setMinPrice,
  setMaxPrice,
} from "../store/appSlice";
import CartAnnonce from "../components/CartAnnonce";
import MyNavbar from "../components/MyNavBar";

function Annonces() {
  const dispatch = useDispatch();
  const annonces = useSelector((state) => state.app.annonces);
  const categories = useSelector((state) => state.app.categories);
  const filters = useSelector((state) => state.app.filters);

  const [categoryId, setCategoryId] = useState("");
  const [focused, setFocused] = useState(null);

  // ✅ قراءة من Redux مباشرة
  const location = filters.city;
  const priceMin = filters.minPrice;
  const priceMax = filters.maxPrice;
  const search = filters.search;

  // ✅ filter أوتوماتيك بدون زر — كيتحسب مع كل تبديل
  const filtered = annonces.filter((a) => {
    const price = Number(a.price) || 0;
    const min = Number(priceMin) || 0;
    const max = Number(priceMax) || Infinity;

    const category = categories.find((c) => c.id === a.categoryId);

    const categoryOk = !categoryId || a.categoryId === parseInt(categoryId);

    const locationOk =
      !location || a.Location?.toLowerCase().includes(location.toLowerCase());

    const priceOk = price >= min && price <= max;

    const textOk =
      !search ||
      a.title?.toLowerCase().includes(search.toLowerCase()) ||
      a.Location?.toLowerCase().includes(search.toLowerCase()) ||
      category?.name?.toLowerCase().includes(search.toLowerCase());

    return categoryOk && locationOk && priceOk && textOk;
  });

  // ✅ reset — يمسح كلشي فـ Redux
  const handleReset = () => {
    dispatch(setSearch(""));
    dispatch(setCity(""));
    dispatch(setMinPrice(""));
    dispatch(setMaxPrice(""));
    setCategoryId("");
  };

  return (
    <>
      <div
        className="bg-gray-100 min-h-screen pt-6 px-6"
        style={{ marginTop: "40px" }}
      >
        {/* SearchBar */}
        <div className="rounded-3xl px-8 py-6 w-full mb-6 bg-white shadow-md">
          <h1 className="text-center text-2xl font-bold text-gray-800 mb-5 tracking-tight">
            Trouvez votre bien idéal 🏠
          </h1>

          <div className="flex flex-wrap gap-3 items-center">
            {/* Catégorie — يبقى useState محلي */}
            <div
              className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
              style={{
                background: focused === "cat" ? "#fff" : "#f0f7ff",
                border:
                  focused === "cat" ? "2px solid #3b82f6" : "2px solid #dbeafe",
                boxShadow:
                  focused === "cat" ? "0 0 0 4px rgba(59,130,246,0.1)" : "none",
                minWidth: "140px",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.2"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                onFocus={() => setFocused("cat")}
                onBlur={() => setFocused(null)}
                className="bg-transparent outline-none text-gray-700 text-sm font-medium w-full"
              >
                <option value="">Toutes catégories</option>
                {categories?.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Location — dispatch setCity */}
            <div
              className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
              style={{
                background: focused === "loc" ? "#fff" : "#f0f7ff",
                border:
                  focused === "loc" ? "2px solid #3b82f6" : "2px solid #dbeafe",
                boxShadow:
                  focused === "loc" ? "0 0 0 4px rgba(59,130,246,0.1)" : "none",
                minWidth: "140px",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.2"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <input
                type="text"
                placeholder="Ville (ex: Rabat)"
                value={location}
                onChange={(e) => dispatch(setCity(e.target.value))} // ← Redux
                onFocus={() => setFocused("loc")}
                onBlur={() => setFocused(null)}
                className="bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm font-medium w-full"
              />
            </div>

            {/* Prix Min — dispatch setMinPrice */}
            <div
              className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
              style={{
                background: focused === "min" ? "#fff" : "#f0f7ff",
                border:
                  focused === "min" ? "2px solid #3b82f6" : "2px solid #dbeafe",
                boxShadow:
                  focused === "min" ? "0 0 0 4px rgba(59,130,246,0.1)" : "none",
                minWidth: "120px",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.2"
              >
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              <input
                type="number"
                placeholder="Prix min"
                value={priceMin}
                onChange={(e) => dispatch(setMinPrice(e.target.value))} // ← Redux
                onFocus={() => setFocused("min")}
                onBlur={() => setFocused(null)}
                className="bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm font-medium w-full"
              />
            </div>

            {/* Prix Max — dispatch setMaxPrice */}
            <div
              className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
              style={{
                background: focused === "max" ? "#fff" : "#f0f7ff",
                border:
                  focused === "max" ? "2px solid #3b82f6" : "2px solid #dbeafe",
                boxShadow:
                  focused === "max" ? "0 0 0 4px rgba(59,130,246,0.1)" : "none",
                minWidth: "120px",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.2"
              >
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              <input
                type="number"
                placeholder="Prix max"
                value={priceMax}
                onChange={(e) => dispatch(setMaxPrice(e.target.value))} // ← Redux
                onFocus={() => setFocused("max")}
                onBlur={() => setFocused(null)}
                className="bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm font-medium w-full"
              />
            </div>

            {/* Reset */}
            <button
              onClick={handleReset}
              className="flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold text-gray-500 text-sm transition-all duration-200 active:scale-95"
              style={{
                background: "#f3f4f6",
                border: "2px solid #e5e7eb",
                whiteSpace: "nowrap",
              }}
            >
              ✕ Reset
            </button>
          </div>
        </div>

        {/* عداد النتائج */}
        <p className="text-gray-500 text-sm mb-4 px-2">
          {filtered.length} annonce{filtered.length > 1 ? "s" : ""} trouvée
          {filtered.length > 1 ? "s" : ""}
        </p>

        <CartAnnonce annonces={filtered} />
      </div>
      <MyNavbar />
    </>
  );
}

export default Annonces;
