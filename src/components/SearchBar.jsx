import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [location, setLocation] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [focused, setFocused] = useState(null);

  const handleClick = () => {
    onSearch({ location, priceMin, priceMax });
  };

  return (
    <div
      className="flex items-center justify-center"
      style={{ marginTop: "20px", marginBottom: "20px" }}
    >
      <div
        className="rounded-3xl px-10 py-8 w-full"
        style={{ border: "2px solid blue" }}
      >
        <h1 className="text-center text-2xl font-bold text-gray-800 mb-6 tracking-tight">
          Trouvez votre bien idéal 🏠
        </h1>

        <div className="flex gap-3 items-center">
          {/* Location */}
          <div
            className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
            style={{
              background: focused === "location" ? "#fff" : "#f0f7ff",
              border:
                focused === "location"
                  ? "2px solid #3b82f6"
                  : "2px solid #dbeafe",
              boxShadow:
                focused === "location"
                  ? "0 0 0 4px rgba(59,130,246,0.1)"
                  : "none",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <input
              type="text"
              placeholder="Ville (ex: Rabat)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onFocus={() => setFocused("location")}
              onBlur={() => setFocused(null)}
              className="bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm font-medium w-full"
            />
          </div>

          {/* Prix Min */}
          <div
            className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
            style={{
              background: focused === "priceMin" ? "#fff" : "#f0f7ff",
              border:
                focused === "priceMin"
                  ? "2px solid #3b82f6"
                  : "2px solid #dbeafe",
              boxShadow:
                focused === "priceMin"
                  ? "0 0 0 4px rgba(59,130,246,0.1)"
                  : "none",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            <input
              type="number"
              placeholder="Prix min"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              onFocus={() => setFocused("priceMin")}
              onBlur={() => setFocused(null)}
              className="bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm font-medium w-full"
            />
          </div>

          {/* Prix Max */}
          <div
            className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
            style={{
              background: focused === "priceMax" ? "#fff" : "#f0f7ff",
              border:
                focused === "priceMax"
                  ? "2px solid #3b82f6"
                  : "2px solid #dbeafe",
              boxShadow:
                focused === "priceMax"
                  ? "0 0 0 4px rgba(59,130,246,0.1)"
                  : "none",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            <input
              type="number"
              placeholder="Prix max"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              onFocus={() => setFocused("priceMax")}
              onBlur={() => setFocused(null)}
              className="bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm font-medium w-full"
            />
          </div>

          {/* Button */}
          <button
            onClick={handleClick}
            className="flex items-center gap-2 rounded-2xl px-6 py-3 font-semibold text-white text-sm transition-all duration-200 active:scale-95"
            style={{
              background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
              boxShadow: "0 4px 15px rgba(59,130,246,0.4)",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 6px 20px rgba(59,130,246,0.55)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 4px 15px rgba(59,130,246,0.4)")
            }
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            Recherche
          </button>
        </div>
      </div>
    </div>
  );
}
