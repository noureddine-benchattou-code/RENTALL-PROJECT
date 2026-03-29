

// import { useState } from "react"
// import { useParams } from "react-router-dom"
// import { useSelector } from "react-redux"
// import { motion } from "framer-motion"
// import Card from "../components/Card"

// function Details() {
//   const { id } = useParams()
//   const { data } = useSelector((state) => state.annonces)
//   const [selectedImg, setSelectedImg] = useState(null)

//   const annonce = data.find(item => item.id === parseInt(id))

//   if (!annonce) return <p className="p-10">Loading...</p>

//   const related = data
//     .filter(item =>
//       item.category === annonce.category && item.id !== annonce.id
//     )
//     .slice(0, 8)

//   return (
//     <div className="p-6 md:p-10 space-y-8 bg-gray-100 min-h-screen">

//       {/* 🔥 IMAGES */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-3 gap-4"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//       >

//         {/* main image */}
//         <motion.img
//           key={selectedImg || annonce.img}
//           src={selectedImg || annonce.img}
//           className="col-span-2 h-[300px] md:h-[350px] w-full object-cover rounded-2xl"
//           initial={{ scale: 0.9, opacity: 0.7 }}
//           animate={{ scale: 1, opacity: 1 }}
//           transition={{ duration: 0.4 }}
//         />

//         {/* thumbnails */}
//         <div className="flex flex-col gap-4">
//           {[annonce.img, ...annonce.images].map((img, i) => (
//             <motion.img
//               key={i}
//               src={img}
//               onClick={() => setSelectedImg(img)}
//               whileHover={{ scale: 1.05 }}
//               className={`h-[140px] object-cover rounded-2xl cursor-pointer border-2
//                 ${selectedImg === img || (!selectedImg && i === 0)
//                   ? "border-blue-500"
//                   : "border-transparent opacity-70"
//                 }`}
//             />
//           ))}
//         </div>

//       </motion.div>

//       {/* 🔥 INFO */}
//       <motion.div
//         className="bg-gradient-to-r from-gray-200 to-gray-100 p-6 rounded-2xl flex flex-col md:flex-row justify-between gap-6"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.2 }}
//       >

//         <div className="space-y-3">

//           <h1 className="text-2xl font-bold">
//             {annonce.title}
//           </h1>

//           <div className="flex gap-6 text-sm text-gray-600">
//             <p>📍 {annonce.city}</p>
//             <p>👁️ 504 vues</p>
//           </div>

//           <div className="flex gap-6 text-sm text-gray-600">
//             <p>💬 12 commentaires</p>
//             <p>🟢 Disponible</p>
//           </div>

//           <div className="mt-4">
//             <h3 className="font-semibold">Description</h3>
//             <p className="text-gray-700 text-sm">
//               {annonce.description}
//             </p>
//           </div>

//         </div>

//         {/* OWNER */}
//         <motion.div
//           className="bg-white rounded-xl p-4 shadow-md w-full md:w-[280px]"
//           initial={{ opacity: 0, x: 50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ delay: 0.3 }}
//         >

//           <div className="flex items-center gap-3 mb-3">
//             <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center font-bold">
//               {annonce.owner[0]}
//             </div>

//             <div>
//               <p className="font-semibold">{annonce.owner}</p>
//               <p className="text-xs text-gray-500">Depuis 2023</p>
//             </div>
//           </div>

//           <div className="flex gap-2">
//             <motion.button whileHover={{ scale: 1.1 }} className="bg-green-500 text-white px-3 py-2 rounded-lg text-sm">
//               💬
//             </motion.button>

//             <motion.button whileHover={{ scale: 1.1 }} className="bg-blue-500 text-white px-3 py-2 rounded-lg text-sm">
//               📞
//             </motion.button>

//             <motion.button whileHover={{ scale: 1.05 }} className="bg-gray-200 px-3 py-2 rounded-lg text-sm">
//               Contacter
//             </motion.button>
//           </div>

//         </motion.div>

//       </motion.div>

//       {/* 🔥 RELATED */}
//       <div>
//         <h2 className="text-lg font-bold mb-4">
//           Annonces similaires
//         </h2>

//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           {related.map((item, index) => (
//             <motion.div
//               key={item.id}
//               initial={{ opacity: 0, y: 40 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: index * 0.1 }}
//             >
//               <Card
//                 id={item.id}
//                 img={item.img}
//                 title={item.title}
//                 price={item.price}
//                 city={item.city}
//               />
//             </motion.div>
//           ))}
//         </div>
//       </div>

//     </div>
//   )
// }

// export default Details

// import { useState } from "react";
// import { useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import CartAnnonce from "../components/CartAnnonce";

// function Details() {

//   const { id } = useParams();
//   // const { data } = useSelector((state) => state.annonces);
//   const data = useSelector((state) => state.annonces);
//   const users = useSelector((state) => state.app.users);

//   const [selectedImg, setSelectedImg] = useState(null);

//   // ✅ نلقاو annonce
//   const annonce = data.find((item) => item.id == id);

//   if (!annonce) {
//     return (
//       <p className="p-10 text-center text-gray-500">
//         Loading...
//       </p>
//     );
//   }

//   // ✅ user
//   const user = users.find((u) => u.id === annonce.userId);

//   // ✅ related annonces
//   const related = data
//     .filter(
//       (item) =>
//         item.categoryId === annonce.categoryId &&
//         item.id !== annonce.id
//     )
//     .slice(0, 4);
//     console.log("DATA:", data);
// console.log("ID:", id);

//   return (
//     <div className="p-6 md:p-10 bg-gray-100 min-h-screen space-y-10">

//       {/* 🔥 IMAGES */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-3 gap-4"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//       >

//         {/* main image */}
//         <motion.img
//           key={selectedImg || annonce.image}
//           src={selectedImg || annonce.image}
//           className="col-span-2 h-[300px] md:h-[380px] w-full object-cover rounded-2xl"
//           initial={{ scale: 0.9 }}
//           animate={{ scale: 1 }}
//         />

//         {/* thumbnails */}
//         <div className="flex md:flex-col gap-3">
//           {[annonce.image, ...(annonce.images || [])].map((img, i) => (
//             <img
//               key={i}
//               src={img}
//               onClick={() => setSelectedImg(img)}
//               className={`h-24 md:h-[110px] w-full object-cover rounded-xl cursor-pointer border-2
//               ${
//                 selectedImg === img || (!selectedImg && i === 0)
//                   ? "border-blue-500"
//                   : "border-transparent opacity-70"
//               }`}
//             />
//           ))}
//         </div>

//       </motion.div>

//       {/* 🔥 INFO */}
//       <motion.div
//         className="bg-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between gap-6"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//       >

//         {/* LEFT */}
//         <div className="space-y-3">

//           <h1 className="text-2xl font-bold">
//             {annonce.title}
//           </h1>

//           <p className="text-yellow-500 font-bold text-xl">
//             {annonce.price.toLocaleString()} MAD
//           </p>

//           <p className="text-gray-500">
//             📍 {annonce.Location}
//           </p>

//           <div className="text-sm text-gray-600">
//             🟢 Disponible • 👁️ 120 vues • 💬 8 commentaires
//           </div>

//           <div className="mt-4">
//             <h3 className="font-semibold">Description</h3>
//             <p className="text-gray-700 text-sm">
//               {annonce.description ||
//                 "Belle annonce située à Casablanca, idéale pour location ou investissement."}
//             </p>
//           </div>

//         </div>

//         {/* RIGHT (USER) */}
//         <div className="bg-gray-50 rounded-xl p-4 w-full md:w-[280px] shadow">

//           <div className="flex items-center gap-3 mb-4">

//             <img
//               src={user?.avatar || "https://i.pravatar.cc/100"}
//               className="w-12 h-12 rounded-full object-cover"
//             />

//             <div>
//               <p className="font-semibold">
//                 {user?.name || "Utilisateur"}
//               </p>
//               <p className="text-xs text-gray-500">
//                 Membre depuis 2023
//               </p>
//             </div>

//           </div>

//           <div className="flex gap-2">
//             <button className="bg-green-500 text-white px-3 py-2 rounded-lg text-sm w-full">
//               💬 Message
//             </button>

//             <button className="bg-blue-500 text-white px-3 py-2 rounded-lg text-sm w-full">
//               📞 Appeler
//             </button>
//           </div>

//         </div>

//       </motion.div>

//       {/* 🔥 RELATED */}
//       <div>
//         <h2 className="text-lg font-bold mb-4">
//           Annonces similaires
//         </h2>

//         <CartAnnonce annonces={related} />
//       </div>
      

//     </div>
//   );
// }

// export default Details;


// import { useState } from "react";
// import { useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import CartAnnonce from "../components/CartAnnonce";

// function Details() {

//   const { id } = useParams();

//   // ✅ data من redux
//   const data = useSelector((state) => state.annonces);
//   const users = useSelector((state) => state.app.users || []);

//   const [selectedImg, setSelectedImg] = useState(null);

//   // ✅ loading protection
//   if (!data || data.length === 0) {
//     return <p className="p-10 text-center">Loading data...</p>;
//   }

//   // ✅ نلقاو annonce
//   const annonce = data.find((item) => item.id == id);

//   if (!annonce) {
//     return <p className="p-10 text-center">Annonce non trouvée</p>;
//   }

//   // ✅ user protection
//   const user = users.find((u) => u.id === annonce.userId) || {};

//   // ✅ related annonces
//   const related = data
//     .filter(
//       (item) =>
//         item.categoryId === annonce.categoryId &&
//         item.id !== annonce.id
//     )
//     .slice(0, 4);

//   return (
//     <div className="p-6 md:p-10 bg-gray-100 min-h-screen space-y-10">

//       {/* 🔥 IMAGES */}
//       <motion.div
//         className="grid grid-cols-1 md:grid-cols-3 gap-4"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//       >

//         {/* main image */}
//         <motion.img
//           key={selectedImg || annonce.image}
//           src={selectedImg || annonce.image}
//           className="col-span-2 h-[300px] md:h-[380px] w-full object-cover rounded-2xl"
//         />

//         {/* thumbnails */}
//         <div className="flex md:flex-col gap-3">
//           {[annonce.image, ...(annonce.images || [])].map((img, i) => (
//             <img
//               key={i}
//               src={img}
//               onClick={() => setSelectedImg(img)}
//               className={`h-24 md:h-[110px] w-full object-cover rounded-xl cursor-pointer border-2
//               ${
//                 selectedImg === img || (!selectedImg && i === 0)
//                   ? "border-blue-500"
//                   : "border-transparent opacity-70"
//               }`}
//             />
//           ))}
//         </div>

//       </motion.div>

//       {/* 🔥 INFO */}
//       <motion.div
//         className="bg-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between gap-6"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//       >

//         {/* LEFT */}
//         <div className="space-y-3">

//           <h1 className="text-2xl font-bold">
//             {annonce.title}
//           </h1>

//           <p className="text-yellow-500 font-bold text-xl">
//             {annonce.price ? annonce.price.toLocaleString() : "0"} MAD
//           </p>

//           <p className="text-gray-500">
//             📍 {annonce.Location}
//           </p>

//           <div className="text-sm text-gray-600">
//             🟢 Disponible • 👁️ 120 vues • 💬 8 commentaires
//           </div>

//           <div className="mt-4">
//             <h3 className="font-semibold">Description</h3>
//             <p className="text-gray-700 text-sm">
//               {annonce.description ||
//                 "Belle annonce située à Casablanca, idéale pour location ou investissement."}
//             </p>
//           </div>

//         </div>

//         {/* RIGHT USER */}
//         <div className="bg-gray-50 rounded-xl p-4 w-full md:w-[280px] shadow">

//           <div className="flex items-center gap-3 mb-4">

//             <img
//               src={user.avatar || "https://i.pravatar.cc/100"}
//               alt="user"
//               className="w-12 h-12 rounded-full object-cover"
//             />

//             <div>
//               <p className="font-semibold">
//                 {user.name || "Utilisateur"}
//               </p>
//               <p className="text-xs text-gray-500">
//                 Membre depuis 2023
//               </p>
//             </div>

//           </div>

//           <div className="flex gap-2">
//             <button className="bg-green-500 text-white px-3 py-2 rounded-lg text-sm w-full">
//               💬 Message
//             </button>

//             <button className="bg-blue-500 text-white px-3 py-2 rounded-lg text-sm w-full">
//               📞 Appeler
//             </button>
//           </div>

//         </div>

//       </motion.div>

//       {/* 🔥 RELATED */}
//       <div>
//         <h2 className="text-lg font-bold mb-4">
//           Annonces similaires
//         </h2>

//         <CartAnnonce annonces={related} />
//       </div>

//     </div>
//   );
// }

// export default Details;




















// pages/Details.jsx

import { useState,useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { useSelector } from "react-redux"
import { motion } from "framer-motion"
import { MapPin, Eye, MessageCircle, Phone, ArrowLeft } from "lucide-react"

function Details() {
  const { id } = useParams()
  const annonces = useSelector((state) => state.app.annonces)
  const users = useSelector((state) => state.app.users)

  const [selectedImg, setSelectedImg] = useState(null)
  useEffect(() => {
  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, 400)
}, [id])

  const annonce = annonces.find(item => item.id === parseInt(id))
  const user = users.find(u => u.id === annonce?.userId)

  if (!annonce) return <p className="p-10 text-center text-gray-400">Chargement...</p>

  const allImages = [annonce.image, ...(annonce.images || [])]

  const related = annonces
    .filter(item => item.categoryId === annonce.categoryId && item.id !== annonce.id)
    .slice(0, 4)

  return (
    <div className="p-6 md:p-10 space-y-8 bg-gray-100 min-h-screen" style={{ marginTop: "60px" }}>

      {/* Back */}
      <Link to="/annonces" className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:underline">
        <ArrowLeft size={16} /> Retour aux annonces
      </Link>

      {/* 🖼️ IMAGES */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Main Image */}
        <motion.img
          key={selectedImg || annonce.image}
          src={selectedImg || annonce.image}
          alt={annonce.title}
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
              className={`h-[120px] object-cover rounded-2xl cursor-pointer border-2 transition-all
                ${(selectedImg === img) || (!selectedImg && i === 0)
                  ? "border-blue-500 shadow-md"
                  : "border-transparent opacity-60"
                }`}
            />
          ))}
        </div>
      </motion.div>

      {/* 📋 INFO */}
      <motion.div
        className="bg-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row justify-between gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Left */}
        <div className="space-y-4 flex-1">

          <span className={`text-xs font-bold px-3 py-1 rounded-full ${
            annonce.type === "propose"
              ? "text-blue-600 bg-blue-100"
              : "text-green-600 bg-green-100"
          }`}>
            {annonce.type === "propose" ? "Offre" : "Recherche"}
          </span>

          <h1 className="text-2xl font-bold text-gray-900">{annonce.title}</h1>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
            <p className="flex items-center gap-1">
              <MapPin size={14} className="text-yellow-500" />
              {annonce.Location}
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
            {annonce.price} DH
            <span className="text-sm font-medium text-gray-400"> /jour</span>
          </p>

          <div>
            <h3 className="font-semibold text-gray-800 mb-1">Description</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {annonce.description || "Aucune description disponible pour cette annonce."}
            </p>
          </div>

        </div>

        {/* Right — Owner */}
        <motion.div
          className="bg-gray-50 rounded-2xl p-5 shadow-sm w-full md:w-[270px] flex flex-col gap-4"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="font-bold text-gray-700 text-sm">Propriétaire</h3>

          <div className="flex items-center gap-3">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
            />
            <div>
              <p className="font-semibold text-gray-800">{user?.name || "Inconnu"}</p>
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

      {/* 🔗 RELATED */}
      {related.length > 0 && (
        <div>
          <h2 className="text-lg font-bold mb-4 text-gray-800">Annonces similaires</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/annonce/${item.id}`}>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition duration-300">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-36 object-cover"
                    />
                    <div className="p-3">
                      <p className="text-sm font-bold truncate">{item.title}</p>
                      <p className="text-yellow-500 font-bold text-sm">
                        {item.price} DH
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
  )
}

export default Details