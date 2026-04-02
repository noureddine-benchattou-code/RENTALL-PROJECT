import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { MapPin, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import CartAnnonce from "../components/CartAnnonce";
import MyNavbar from "../components/MyNavBar";

function EntreprisePage() {
  const { id } = useParams();
  const entreprises = useSelector((state) => state.app.entreprises);
  const annonces = useSelector((state) => state.app.annonces);

  const entreprise = entreprises?.find((e) => e.id === parseInt(id));

  if (!entreprise)
    return <p className="p-10 text-center text-gray-400">Chargement...</p>;

  //   const entrepriseAnnonces = annonces.filter(a =>
  //     entreprise.annonces.includes(a.id)
  //   )
  const entrepriseAnnonces = annonces.filter(
    (a) => a.entrepriseId === parseInt(id),
  );
  return (
    <>
      <div className="bg-gray-100 min-h-screen" style={{ marginTop: "60px" }}>
        <motion.div
          className="bg-white shadow-sm px-8 py-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-blue-600 text-sm font-semibold hover:underline mb-4"
          >
            <ArrowLeft size={15} /> Retour
          </Link>

          <div className="flex items-center gap-5 mt-2">
            <img
              src={entreprise.image}
              alt={entreprise.name}
              className="w-20 h-20 rounded-2xl object-cover shadow-md"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {entreprise.icon} {entreprise.name}
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                {entreprise.description}
              </p>
              <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                <MapPin size={12} className="text-yellow-500" />
                {entreprise.Location}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="px-8 py-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            Annonces de {entreprise.name}
            <span className="ml-2 text-sm font-normal text-gray-400">
              ({entrepriseAnnonces.length} annonces)
            </span>
          </h2>
          <CartAnnonce annonces={entrepriseAnnonces} />
        </div>
      </div>
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {entreprise.icon} {entreprise.name}
        </h1>
        <p className="text-gray-500 text-sm mt-1">{entreprise.description}</p>
        <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
          <MapPin size={12} className="text-yellow-500" />
          {entreprise.Location}
        </p>
        {/* ✅ زيد هاد السطرين */}
        <p className="text-xs text-gray-400 mt-1">📞 {entreprise.phone}</p>
        <p className="text-xs text-gray-400 mt-1">✉️ {entreprise.email}</p>
      </div>
      <MyNavbar />
    </>
  );
}

export default EntreprisePage;
