import { useSelector } from "react-redux";
import { Search, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import slide1 from "../assets/selider/selider1.png";
import { Link } from "react-router-dom";
// ─── SLIDER DATA ─────────────────────────────────
const slides = [
  { image: slide1, title: "Louer des voitures facilement" },
  { image: slide1, title: "Trouvez votre logement idéal" },
  { image: slide1, title: "Les meilleures offres au Maroc" },
];

export default function Header() {
  // categories من Redux store
  const categories = useSelector((state) => state.app.categories);

  // ─── STATE ──────────────────────────────────────
  const [current, setCurrent] = useState(0); // slider
  const [query, setQuery] = useState(""); // search input
  const [city, setCity] = useState(""); // ville select
  const [filtered, setFiltered] = useState([]); // suggestions autocomplete
  const [show, setShow] = useState(false); // show suggestions

  // ─── SLIDER AUTOPLAY ───────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // ─── FILTER SUGGESTIONS ────────────────────────
  useEffect(() => {
    if (query.trim() === "") {
      setFiltered([]);
      return;
    }
    const results = categories.filter((cat) =>
      cat.name.toLowerCase().includes(query.toLowerCase()),
    );
    setFiltered(results);
  }, [query, categories]);

  return (
    <section className="w-full">
      {/* ───── SLIDER ───── */}
      <div className="relative h-[320px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={slides[current].image}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="absolute w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70" />

        {/* content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center gap-5 px-4 pt-14">
          {/* slider title */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={current}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.4 }}
              className="text-white text-2xl md:text-4xl font-bold text-center drop-shadow-xl"
            >
              {slides[current].title}
            </motion.h1>
          </AnimatePresence>

          {/* ─── SEARCH BAR ─── */}
          <div className="flex w-full max-w-2xl gap-3">
            {/* ville select */}
            <div className="flex items-center bg-white/80 rounded-xl px-3 h-11 shadow-lg w-[150px]">
              <MapPin size={20} className="text-blue-500" />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="ml-2 w-full outline-none text-sm bg-transparent"
              >
                <option value="">Ville</option>
                <option>Casablanca</option>
                <option>Rabat</option>
                <option>Marrakech</option>
                <option>Fès</option>
                <option>Tanger</option>
                <option>Agadir</option>
              </select>
            </div>

            {/* search input with autocomplete */}
            <div className="relative flex-[2]">
              <div className="flex items-center bg-white/80 rounded-xl px-3 h-11 shadow-lg focus-within:ring-2 focus-within:ring-blue-400">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShow(true);
                  }}
                  onBlur={() => setTimeout(() => setShow(false), 150)}
                  onFocus={() => setShow(true)}
                  placeholder="Rechercher un bien à louer..."
                  className="w-full outline-none text-sm text-gray-700 placeholder-gray-700 bg-transparent"
                />
              </div>

              {/* suggestions dropdown */}
              {show && filtered.length > 0 && (
                <div className="absolute top-14 w-full bg-white rounded-xl shadow-lg z-50">
                  {filtered.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      onMouseDown={() => {
                        // onMouseDown prevents blur issue
                        setQuery(item.name);
                        setShow(false);
                      }}
                      className="px-4 py-2 text-sm cursor-pointer hover:bg-blue-50"
                    >
                      {item.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* search button */}
            <button className="h-11 px-6 bg-blue-700/80 text-white rounded-xl font-semibold hover:bg-blue-700 active:scale-95 transition shadow-lg flex items-center gap-2">
              <Search size={18} />
              Search
            </button>
          </div>

          {/* slider dots */}
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <span
                key={i}
                onClick={() => setCurrent(i)}
                className={`cursor-pointer rounded-full transition-all ${
                  i === current
                    ? "w-7 h-2.5 bg-white"
                    : "w-2.5 h-2.5 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Categories*/}
      <div className="relative w-full flex justify-center -mt-16">
        {/* Background */}
        <div
          className="absolute bottom-4 h-16 
       w-[580px] 
       bg-gray-400/60 rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.20)]
       z-0"
        />

        {/* Cards container */}
        <div
          className="relative flex gap-5 px-4 py-3
       overflow-x-auto overflow-y-hidden  /* يمنع vertical scroll */
       scroll-smooth snap-x snap-mandatory scroll-thin
       w-[580px] z-10" /* فوق الخلفية */
        >
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`} // هنا نربط كل category مع صفحة annonce ديالو
              className="flex flex-col items-center w-20 flex-shrink-0 cursor-pointer group snap-start"
            >
              {/* Card */}
              <div
                className="w-20 h-16 bg-white rounded-xl shadow-md border
           flex items-center justify-center
           transition-all duration-300
           group-hover:-translate-y-1
           group-hover:shadow-lg"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-9 h-9 object-contain"
                />
              </div>

              {/* Label */}
              <span
                className="text-xs text-gray-700 text-center mt-1 
           group-hover:text-blue-600 transition-colors"
              >
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
