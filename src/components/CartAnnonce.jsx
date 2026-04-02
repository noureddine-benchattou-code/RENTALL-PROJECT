import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { MapPin, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

export default function CartAnnonce({ annonces }) {
  const users = useSelector((state) => state.app.users);

  if (!annonces || annonces.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10">Aucune annonce trouvée</p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {annonces.map((annonce) => {
        const user = users.find((u) => u.id === annonce.userId);

        return (
          <Link
            key={annonce.id}
            to={`/details/${annonce.id}`}
            className="transform transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-md">
              {/* HEADER */}
              <div className="flex items-center gap-3 p-3">
                <img
                  src={user?.avatar || "https://i.pravatar.cc/100"}
                  alt={user?.name}
                  className="w-9 h-9 rounded-full object-cover border"
                />

                <div className="min-w-0">
                  <p className="text-sm font-bold truncate">
                    {user?.name || "Inconnu"}
                  </p>

                  <p className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock size={11} />
                    {annonce.createdAt
                      ? formatDistanceToNow(new Date(annonce.createdAt), {
                          addSuffix: true,
                          locale: fr,
                        })
                      : "il y a quelques heures"}
                  </p>
                </div>

                <span
                  className={`ml-auto text-[10px] font-bold px-2 py-1 rounded-full ${
                    annonce.type === "propose"
                      ? "text-blue-600 bg-blue-100"
                      : "text-green-600 bg-green-100"
                  }`}
                >
                  {annonce.type === "propose" ? "Offre" : "Recherche"}
                </span>
              </div>

              {/* IMAGE */}
              <img
                src={annonce.images?.[0] || annonce.image}
                alt={annonce.title}
                className="w-full h-44 object-cover"
              />

              {/* CONTENT */}
              <div className="p-3">
                <h2 className="text-sm font-bold truncate">{annonce.title}</h2>

                <p className="text-orange-400 font-semibold text-sm">
                  {annonce.price.toLocaleString()} MAD
                  <span className="text-gray-400 text-xs"> /jour</span>
                </p>

                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <MapPin size={12} className="text-orange-300" />
                  {annonce.Location}
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
