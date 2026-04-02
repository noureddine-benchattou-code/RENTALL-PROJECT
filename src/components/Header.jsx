import { useSelector, useDispatch } from "react-redux";
import { setSearch, setCity } from "../store/appSlice";
import { Search, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import slide1 from "../assets/selider/selider1.png";

const slides = [
  { image: slide1, title: "Louer des voitures facilement" },
  { image: slide1, title: "Trouvez votre logement idéal" },
  { image: slide1, title: "Les meilleures offres au Maroc" },
];

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const categories = useSelector((state) => state.app.categories);
  const annonces = useSelector((state) => state.app.annonces);
  const query = useSelector((state) => state.app.filters.search);
  const city = useSelector((state) => state.app.filters.city);

  const [current, setCurrent] = useState(0);
  const [filtered, setFiltered] = useState([]);
  const [show, setShow] = useState(false);

  // ─── SLIDER AUTOPLAY ───────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // ─── SUGGESTIONS — annonces فقط ────────────────
  useEffect(() => {
    if (query.trim() === "") {
      setFiltered([]);
      return;
    }

    const q = query.toLowerCase();

    const annonceResults = annonces
      .filter(
        (a) =>
          a.title?.toLowerCase().includes(q) ||
          a.Location?.toLowerCase().includes(q),
      )
      .slice(0, 5)
      .map((a) => ({ id: a.id, name: a.title, type: "annonce" }));

    setFiltered(annonceResults);
  }, [query, annonces]);

  // ─── NAVIGATE TO ANNONCES ──────────────────────
  const handleSearch = () => {
    navigate("/annonces");
  };

  return (
    <section className="w-full">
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

        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70" />

        <div className="absolute inset-0 flex flex-col justify-center items-center gap-5 px-4 pt-14">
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

          <div className="flex w-full max-w-2xl gap-3">
            {/* City Select */}
            <div className="flex items-center bg-white/80 rounded-xl px-3 h-11 shadow-lg w-[150px]">
              <MapPin size={20} className="text-blue-500" />
              <select
                value={city}
                onChange={(e) => dispatch(setCity(e.target.value))}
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

            {/* Search Input */}
            <div className="relative flex-[2]">
              <div className="flex items-center bg-white/80 rounded-xl px-3 h-11 shadow-lg focus-within:ring-2 focus-within:ring-blue-400">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    dispatch(setSearch(e.target.value));
                    setShow(true);
                  }}
                  onBlur={() => setTimeout(() => setShow(false), 150)}
                  onFocus={() => setShow(true)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="Rechercher un bien à louer..."
                  className="w-full outline-none text-sm text-gray-700 placeholder-gray-700 bg-transparent"
                />
              </div>

              {/* Suggestions */}
              {show && filtered.length > 0 && (
                <div className="absolute top-14 w-full bg-white rounded-xl shadow-lg z-50 overflow-hidden">
                  {filtered.map((item) => (
                    <div
                      key={`annonce-${item.id}`}
                      onMouseDown={() => {
                        dispatch(setSearch(item.name));
                        setShow(false);
                        navigate("/annonces");
                      }}
                      className="px-4 py-2 text-sm cursor-pointer hover:bg-blue-50 flex items-center gap-2"
                    >
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-orange-100 text-orange-600">
                        Annonce
                      </span>
                      {item.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className="h-11 px-6 bg-blue-700/80 text-white rounded-xl font-semibold hover:bg-blue-700 active:scale-95 transition shadow-lg flex items-center gap-2"
            >
              <Search size={18} />
              Search
            </button>
          </div>

          {/* Slider Dots */}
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

      {/* Categories */}
      <div className="relative w-full flex justify-center -mt-16">
        <div className="absolute bottom-4 h-16 w-[580px] bg-gray-400/60 rounded-xl shadow-[0_15px_35px_rgba(0,0,0,0.20)] z-0" />
        <div className="relative flex gap-5 px-4 py-3 overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory scroll-thin w-[580px] z-10">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              className="flex flex-col items-center w-20 flex-shrink-0 cursor-pointer group snap-start"
            >
              <div className="w-20 h-16 bg-white rounded-xl shadow-md border flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-9 h-9 object-contain"
                />
              </div>
              <span className="text-xs text-gray-700 text-center mt-1 group-hover:text-blue-600 transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Title */}
      <div className="mt-12 mb-8 flex items-center justify-center gap-4 px-4">
        <div className="flex-1 h-px bg-gray-200" />
        <h1 className="text-xl font-bold text-gray-800 whitespace-nowrap tracking-tight">
          Nos Recommandations
        </h1>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
    </section>
  );
}
