import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import MyNavbar from "../components/MyNavBar";

function EntreprisesType() {
  const { type } = useParams();
  const entreprises = useSelector((state) => state.app.entreprises);
  const annonces = useSelector((state) => state.app.annonces);

  // فلتر بـ type
  const filtered = entreprises.filter((e) => e.type === type);

  return (
    <>
      <div
        className="bg-gray-100 min-h-screen p-8"
        style={{ marginTop: "60px" }}
      >
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Entreprises — {type}
        </h1>
        <p className="text-gray-400 text-sm mb-6">
          {filtered.length} entreprise{filtered.length > 1 ? "s" : ""} trouvée
          {filtered.length > 1 ? "s" : ""}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((ent) => {
            const count = annonces.filter(
              (a) => a.entrepriseId === ent.id,
            ).length;
            return (
              <motion.div
                key={ent.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Link to={`/entreprise/${ent.id}`}>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition duration-300">
                    <img
                      src={ent.image}
                      alt={ent.name}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4">
                      <h2 className="text-lg font-bold text-gray-900">
                        {ent.icon} {ent.name}
                      </h2>
                      <p className="text-xs text-gray-500 mt-1">
                        {ent.description}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <p className="text-xs text-gray-400 flex items-center gap-1">
                          <MapPin size={11} className="text-yellow-500" />
                          {ent.Location}
                        </p>
                        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                          {count} annonce{count > 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
      <MyNavbar />
    </>
  );
}

export default EntreprisesType;
