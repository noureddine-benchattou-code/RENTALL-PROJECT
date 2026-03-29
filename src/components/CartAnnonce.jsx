// import { useSelector } from "react-redux";
// import { Link } from "react-router-dom";
// import { MapPin, Clock } from "lucide-react";
// import { formatDistanceToNow } from "date-fns";
// import { fr } from "date-fns/locale";

// export default function CartAnnonce() {
//   const annonces = useSelector((state) => state.app.annonces);
//   const users = useSelector((state) => state.app.users);

//   return (
//     <div className="px-4 py-8 max-w-[1200px] mx-auto">
//       {/* Title */}
//       <div className="mt-12 mb-8 flex items-center justify-center gap-4">
//         <div className="flex-1 h-px bg-gray-200" />
//         <h1 className="text-xl font-bold text-gray-800 whitespace-nowrap tracking-tight font-nunito">
//           Nos Recommandations
//         </h1>
//         <div className="flex-1 h-px bg-gray-200" />
//       </div>

//       {/* Cards Grid */}
//       <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//         {annonces.map((annonce, i) => {
//           const user = users.find((u) => u.id === annonce.userId);

//           return (
//             <Link
//               key={annonce.id}
//               to={`/annonce/${annonce.id}`}
//               className="transform transition duration-300 hover:-translate-y-1 hover:shadow-lg"
//             >
//               <div className="bg-white rounded-2xl overflow-hidden shadow-md animate-fadeUp">
//                 {/* Header */}
//                 <div className="flex items-center gap-3 p-3">
//                   <img
//                     src={user?.avatar}
//                     alt={user?.name}
//                     className="w-10 h-10 rounded-full object-cover border-2 border-gray-100 flex-shrink-0"
//                   />
//                   <div className="min-w-0">
//                     <p className="text-sm font-bold text-gray-900 truncate font-nunito">
//                       {user?.name || "Inconnu"}
//                     </p>
//                     <p className="text-xs text-gray-400 flex items-center gap-1 font-nunito">
//                       <Clock size={11} />
//                       {annonce.createdAt
//                         ? formatDistanceToNow(new Date(annonce.createdAt), {
//                             addSuffix: true,
//                             locale: fr,
//                           })
//                         : "il y a quelques heures"}
//                     </p>
//                   </div>
//                   <span
//                     className={`ml-auto text-[11px] font-bold px-3 py-1 rounded-full ${
//                       annonce.type === "propose"
//                         ? "text-blue-600 bg-blue-100"
//                         : "text-green-600 bg-green-100"
//                     } font-nunito`}
//                   >
//                     {annonce.type === "propose" ? "Offre" : "Recherche"}
//                   </span>
//                 </div>

//                 {/* Image */}
//                 <div className="relative overflow-hidden">
//                   <img
//                     src={annonce.image}
//                     alt={annonce.title}
//                     className="w-full h-44 object-cover transition-transform duration-500 hover:scale-105"
//                   />
//                 </div>

//                 {/* Content */}
//                 <div className="p-3">
//                   <h2 className="text-sm font-extrabold text-gray-900 truncate font-nunito">
//                     {annonce.title}
//                   </h2>
//                   <p className="text-sm font-extrabold text-yellow-500">
//                     {annonce.price}{" "}
//                     <span className="font-medium text-xs text-gray-400">
//                       /jour
//                     </span>
//                   </p>
//                   <p className="text-xs text-gray-500 flex items-center gap-1 font-nunito">
//                     <MapPin size={13} className="text-yellow-500" />
//                     {annonce.Location}
//                   </p>
//                 </div>
//               </div>
//             </Link>
//           );
//         })}
//       </div>

//       {/* Button */}
//       <div className="flex justify-center mt-9">
//         <Link
//           to="/annonces"
//           className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg transition transform duration-150 hover:bg-blue-700 hover:-translate-y-1 font-nunito"
//         >
//           Parcourir tout
//         </Link>
//       </div>

//       <style>{`
//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fadeUp {
//           animation: fadeUp 0.4s ease forwards;
//         }
//       `}</style>
//     </div>
//   );
// }








// import { useSelector } from "react-redux";
// import { Link } from "react-router-dom";
// import { MapPin, Clock } from "lucide-react";
// import { formatDistanceToNow } from "date-fns";
// import { fr } from "date-fns/locale";

// export default function CartAnnonce({ annonces }) {

//   const users = useSelector((state) => state.app.users);

//   if (!annonces || annonces.length === 0) {
//     return (
//       <p className="text-center text-gray-500 py-10">
//         Aucune annonce trouvée
//       </p>
//     );
//   }

//   return (

//     <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

//       {annonces.map((annonce) => {

//         const user = users.find((u) => u.id === annonce.userId);

//         return (

//           <Link
//             key={annonce.id}
//             to={`/annonce/${annonce.id}`}
//             className="transform transition duration-300 hover:-translate-y-1 hover:shadow-lg"
//           >

//             <div className="bg-white rounded-2xl overflow-hidden shadow-md">

//               {/* Header */}
//               <div className="flex items-center gap-3 p-3">

//                 <img
//                   src={user?.avatar}
//                   alt={user?.name}
//                   className="w-9 h-9 rounded-full object-cover border"
//                 />

//                 <div className="min-w-0">
//                   <p className="text-sm font-bold truncate">
//                     {user?.name || "Inconnu"}
//                   </p>

//                   <p className="text-xs text-gray-400 flex items-center gap-1">
//                     <Clock size={11} />
//                     {annonce.createdAt
//                       ? formatDistanceToNow(new Date(annonce.createdAt), {
//                           addSuffix: true,
//                           locale: fr,
//                         })
//                       : "il y a quelques heures"}
//                   </p>
//                 </div>

//                 <span
//                   className={`ml-auto text-[10px] font-bold px-2 py-1 rounded-full ${
//                     annonce.type === "propose"
//                       ? "text-blue-600 bg-blue-100"
//                       : "text-green-600 bg-green-100"
//                   }`}
//                 >
//                   {annonce.type === "propose" ? "Offre" : "Recherche"}
//                 </span>

//               </div>

//               {/* Image */}
//               <img
//                 src={annonce.image}
//                 alt={annonce.title}
//                 className="w-full h-44 object-cover"
//               />

//               {/* Content */}
//               <div className="p-3">

//                 <h2 className="text-sm font-bold truncate">
//                   {annonce.title}
//                 </h2>

//                 <p className="text-yellow-500 font-bold text-sm">
//                   {annonce.price}
//                   <span className="text-gray-400 text-xs"> /jour</span>
//                 </p>

//                 <p className="text-xs text-gray-500 flex items-center gap-1">
//                   <MapPin size={12} className="text-yellow-500" />
//                   {annonce.Location}
//                 </p>

//               </div>

//             </div>

//           </Link>

//         );
//       })}

//     </div>
//   );
// }



import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { MapPin, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

export default function CartAnnonce({ annonces }) {

  const users = useSelector((state) => state.app.users);

  if (!annonces || annonces.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10">
        Aucune annonce trouvée
      </p>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

      {annonces.map((annonce) => {

        const user = users.find((u) => u.id === annonce.userId);

        return (
          <Link
            key={annonce.id}
            to={`/details/${annonce.id}`} // ✅ هنا تبدلات
            className="transform transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          >

            <div className="bg-white rounded-2xl overflow-hidden shadow-md">

              {/* 🔥 HEADER */}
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

              {/* 🔥 IMAGE */}
              <img
                src={annonce.images?.[0] || annonce.image}
                alt={annonce.title}
                className="w-full h-44 object-cover"
              />

              {/* 🔥 CONTENT */}
              <div className="p-3">

                <h2 className="text-sm font-bold truncate">
                  {annonce.title}
                </h2>

                <p className="text-yellow-500 font-bold text-sm">
                  {annonce.price.toLocaleString()} MAD
                  <span className="text-gray-400 text-xs"> /jour</span>
                </p>

                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <MapPin size={12} className="text-yellow-500" />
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