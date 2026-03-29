// import CartAnnonce from "../components/CartAnnonce";
// import MyNavbar from "../components/MyNavBar";


// function Annonces() {
//   return (
//     <>
    
//     <div className="bg-gray-100 min-h-screen pt-6">
//       <CartAnnonce />
//     </div>
//           <MyNavbar />
    
//     </>
//   );
// }

// export default Annonces;


// import { useSelector } from "react-redux";
// import CartAnnonce from "../components/CartAnnonce";
// import MyNavbar from "../components/MyNavBar";

// function Annonces() {
//   const annonces = useSelector((state) => state.app.annonces); // ← جيب من Redux

//   return (
//     <>
//     <div style={{marginTop:'40px'}}>
//       <div className="bg-gray-100 min-h-screen pt-6">
//         <CartAnnonce annonces={annonces} /> {/* ← بعتها كـ prop */}
//       </div>
//     </div> 
//       <MyNavbar />
//     </>
//   );
// }

// export default Annonces;

// Annonces.jsx
import { useSelector } from "react-redux";
import { useState } from "react";
import CartAnnonce from "../components/CartAnnonce";
import MyNavbar from "../components/MyNavBar";

function Annonces() {
  const annonces = useSelector((state) => state.app.annonces);
  const categories = useSelector((state) => state.app.categories);

  const [filtered, setFiltered] = useState(annonces);
  const [location, setLocation] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [focused, setFocused] = useState(null);

  const handleSearch = () => {
    let result = [...annonces];

    if (categoryId) {
      result = result.filter(item => item.categoryId === parseInt(categoryId));
    }

    if (location) {
      result = result.filter(item =>
        item.Location.toLowerCase().includes(location.toLowerCase())
      );
    }

    if (priceMin) {
      result = result.filter(item => parseInt(item.price) >= parseInt(priceMin));
    }

    if (priceMax) {
      result = result.filter(item => parseInt(item.price) <= parseInt(priceMax));
    }

    setFiltered(result);
  };

  // reset
  const handleReset = () => {
    setLocation("");
    setPriceMin("");
    setPriceMax("");
    setCategoryId("");
    setFiltered(annonces);
  };

  return (
    <>
      <div className="bg-gray-100 min-h-screen pt-6 px-6" style={{ marginTop: "40px" }}>

        {/* SearchBar */}
        <div className="rounded-3xl px-8 py-6 w-full mb-6 bg-white shadow-md">

          <h1 className="text-center text-2xl font-bold text-gray-800 mb-5 tracking-tight font-nunito">
            Trouvez votre bien idéal 🏠
          </h1>

          <div className="flex flex-wrap gap-3 items-center">

            {/* Catégorie */}
            <div
              className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
              style={{
                background: focused === "cat" ? "#fff" : "#f0f7ff",
                border: focused === "cat" ? "2px solid #3b82f6" : "2px solid #dbeafe",
                boxShadow: focused === "cat" ? "0 0 0 4px rgba(59,130,246,0.1)" : "none",
                minWidth: "140px"
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.2">
                <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
              </svg>
              <select
                value={categoryId}
                onChange={e => setCategoryId(e.target.value)}
                onFocus={() => setFocused("cat")}
                onBlur={() => setFocused(null)}
                className="bg-transparent outline-none text-gray-700 text-sm font-medium w-full"
              >
                <option value="">Toutes catégories</option>
                {categories?.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div
              className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
              style={{
                background: focused === "loc" ? "#fff" : "#f0f7ff",
                border: focused === "loc" ? "2px solid #3b82f6" : "2px solid #dbeafe",
                boxShadow: focused === "loc" ? "0 0 0 4px rgba(59,130,246,0.1)" : "none",
                minWidth: "140px"
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <input
                type="text"
                placeholder="Ville (ex: Rabat)"
                value={location}
                onChange={e => setLocation(e.target.value)}
                onFocus={() => setFocused("loc")}
                onBlur={() => setFocused(null)}
                className="bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm font-medium w-full"
              />
            </div>

            {/* Prix Min */}
            <div
              className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
              style={{
                background: focused === "min" ? "#fff" : "#f0f7ff",
                border: focused === "min" ? "2px solid #3b82f6" : "2px solid #dbeafe",
                boxShadow: focused === "min" ? "0 0 0 4px rgba(59,130,246,0.1)" : "none",
                minWidth: "120px"
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.2">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
              <input
                type="number"
                placeholder="Prix min"
                value={priceMin}
                onChange={e => setPriceMin(e.target.value)}
                onFocus={() => setFocused("min")}
                onBlur={() => setFocused(null)}
                className="bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm font-medium w-full"
              />
            </div>

            {/* Prix Max */}
            <div
              className="flex items-center gap-2 flex-1 rounded-2xl px-4 py-3 transition-all duration-200"
              style={{
                background: focused === "max" ? "#fff" : "#f0f7ff",
                border: focused === "max" ? "2px solid #3b82f6" : "2px solid #dbeafe",
                boxShadow: focused === "max" ? "0 0 0 4px rgba(59,130,246,0.1)" : "none",
                minWidth: "120px"
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.2">
                <line x1="12" y1="1" x2="12" y2="23"/>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
              <input
                type="number"
                placeholder="Prix max"
                value={priceMax}
                onChange={e => setPriceMax(e.target.value)}
                onFocus={() => setFocused("max")}
                onBlur={() => setFocused(null)}
                className="bg-transparent outline-none text-gray-700 placeholder-gray-400 text-sm font-medium w-full"
              />
            </div>

            {/* Bouton Recherche */}
            <button
              onClick={handleSearch}
              className="flex items-center gap-2 rounded-2xl px-6 py-3 font-semibold text-white text-sm transition-all duration-200 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                boxShadow: "0 4px 15px rgba(59,130,246,0.4)",
                whiteSpace: "nowrap"
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              Recherche
            </button>

            {/* Bouton Reset */}
            <button
              onClick={handleReset}
              className="flex items-center gap-2 rounded-2xl px-5 py-3 font-semibold text-gray-500 text-sm transition-all duration-200 active:scale-95"
              style={{
                background: "#f3f4f6",
                border: "2px solid #e5e7eb",
                whiteSpace: "nowrap"
              }}
            >
              ✕ Reset
            </button>

          </div>
        </div>

        {/* عداد النتائج */}
        <p className="text-gray-500 text-sm mb-4 px-2">
          {filtered.length} annonce{filtered.length > 1 ? "s" : ""} trouvée{filtered.length > 1 ? "s" : ""}
        </p>

        <CartAnnonce annonces={filtered} />

      </div>
      <MyNavbar />
    </>
  );
}

export default Annonces;