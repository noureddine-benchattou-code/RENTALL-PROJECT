// pages/Details.jsx
import MyNavbar from "../components/MyNavbar";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { MapPin, Eye, MessageCircle, Phone, ArrowLeft } from "lucide-react";

function Details() {
  const { id } = useParams();
  const annonces = useSelector((state) => state.app.annonces || []);
  const users = useSelector((state) => state.app.users || []);

  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const annonce = annonces.find((item) => item.id === parseInt(id));
  const user = users.find((u) => u.id === annonce?.userId) || {};

  if (!annonce) {
    return (
      <p className="p-10 text-center text-gray-400">
        Annonce non trouvée ou chargement...
      </p>
    );
  }

  const {
    image,
    images = [],
    title,
    Location,
    price,
    description,
    type,
    categoryId,
  } = annonce;
  const allImages = [image, ...images];

  const related = annonces
    .filter((item) => item.categoryId === categoryId && item.id !== annonce.id)
    .slice(0, 4);

  return (
    <>
      <MyNavbar />

      <div
        className="min-h-screen bg-gray-100 p-6 md:p-10 space-y-8"
        style={{ marginTop: "60px" }}
      >
        {/* Back */}
        <Link
          to="/annonces"
          className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:underline"
        >
          <ArrowLeft size={16} /> Retour aux annonces
        </Link>

        {/* IMAGES */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Main Image */}
          <motion.img
            key={selectedImg || image}
            src={selectedImg || image}
            alt={title}
            className="col-span-2 h-[300px] md:h-[400px] w-full object-cover rounded-2xl shadow-lg"
            initial={{ scale: 0.95, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
          />

          {/* Thumbnails */}
          <div className="flex flex-col gap-3">
            {allImages.map((img, i) => (
              <motion.img
                key={i}
                src={img}
                alt={`thumb-${i}`}
                onClick={() => setSelectedImg(img)}
                whileHover={{ scale: 1.04 }}
                className={`h-[120px] object-cover rounded-2xl cursor-pointer border-2 transition-all ${
                  selectedImg === img || (!selectedImg && i === 0)
                    ? "border-blue-500 shadow-md"
                    : "border-transparent opacity-60"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* INFO */}
        <motion.div
          className="bg-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row justify-between gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* LEFT */}
          <div className="flex-1 space-y-4">
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full ${
                type === "propose"
                  ? "text-blue-600 bg-blue-100"
                  : "text-green-600 bg-green-100"
              }`}
            >
              {type === "propose" ? "Offre" : "Recherche"}
            </span>

            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>

            <div className="flex flex-wrap gap-4 text-sm text-gray-500">
              <p className="flex items-center gap-1">
                <MapPin size={14} className="text-yellow-500" />
                {Location}
              </p>
              <p className="flex items-center gap-1">
                <Eye size={14} /> 504 vues
              </p>
              <p className="flex items-center gap-1">
                <MessageCircle size={14} /> 12 commentaires
              </p>
              <p className="text-green-600 font-semibold">🟢 Disponible</p>
            </div>

            <p className="text-3xl font-extrabold text-yellow-500">
              {price ?? 0} DH
              <span className="text-sm font-medium text-gray-400"> /jour</span>
            </p>

            <div>
              <h3 className="font-semibold text-gray-800 mb-1">Description</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {description ||
                  "Aucune description disponible pour cette annonce."}
              </p>
            </div>
          </div>

          {/* RIGHT — Owner */}
          <motion.div
            className="bg-gray-50 rounded-2xl p-5 shadow-sm w-full md:w-[270px] flex flex-col gap-4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-bold text-gray-700 text-sm">Propriétaire</h3>

            <div className="flex items-center gap-3">
              <img
                src={user?.avatar || "https://i.pravatar.cc/100"}
                alt={user?.name || "Utilisateur"}
                className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
              />
              <div>
                <p className="font-semibold text-gray-800">
                  {user?.name || "Inconnu"}
                </p>
                <p className="text-xs text-gray-400">Membre depuis 2023</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-1 bg-green-500 text-white py-2 rounded-xl text-sm font-semibold hover:bg-green-600 transition">
                <MessageCircle size={15} /> Chat
              </button>
              <button className="flex-1 flex items-center justify-center gap-1 bg-blue-500 text-white py-2 rounded-xl text-sm font-semibold hover:bg-blue-600 transition">
                <Phone size={15} /> Appel
              </button>
            </div>

            <button className="w-full bg-gray-800 text-white py-2 rounded-xl text-sm font-semibold hover:bg-gray-900 transition">
              Contacter
            </button>
          </motion.div>
        </motion.div>

        {/* RELATED */}
        {related.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-4 text-gray-800">
              Annonces similaires
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link to={`/annonce/${item.id}`}>
                    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition duration-300">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-36 object-cover"
                      />
                      <div className="p-3">
                        <p className="text-sm font-bold truncate">
                          {item.title}
                        </p>
                        <p className="text-yellow-500 font-bold text-sm">
                          {item.price ?? 0} DH
                          <span className="text-gray-400 text-xs"> /jour</span>
                        </p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin size={11} className="text-yellow-500" />
                          {item.Location}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Details;
