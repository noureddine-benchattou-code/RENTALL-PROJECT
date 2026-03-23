import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";

export default function DetailsAnnonce() {
  const { id } = useParams();
  const annonces = useSelector((state) => state.app.annonces);

  const annonce = annonces.find((a) => a.id == Number(id));

  // فقط منين annonce موجودة نقدر نستعمل mainImage
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    if (annonce?.images?.length > 0) {
      setMainImage(annonce.images[0]);
    }
  }, [annonce]);

  if (!annonce) return <p>Annonce introuvable</p>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* 🔥 TOP */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* LEFT - Gallery */}
        <div className="md:col-span-2">
          <img
            src={mainImage}
            className="w-full h-96 object-cover rounded-2xl mb-4"
          />

          <div className="flex gap-3 overflow-x-auto">
            {annonce.images?.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setMainImage(img)}
                className={`h-24 w-32 object-cover rounded-xl cursor-pointer border-2 
                  ${mainImage === img ? "border-blue-500" : "border-transparent"}`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT - Actions */}
        <div className="bg-white p-5 rounded-2xl shadow-md h-fit">
          <h2 className="text-2xl font-bold text-orange-500 mb-3">
            {annonce.price}
          </h2>

          <button className="w-full bg-blue-500 text-white py-2 rounded-lg mb-3 hover:bg-blue-600 transition">
            📩 Contacter
          </button>

          <button className="w-full border py-2 rounded-lg hover:bg-gray-100 transition">
            ❤️ Favoris
          </button>
        </div>
      </div>

      {/* 🔥 BOTTOM */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {/* INFO */}
        <div className="md:col-span-2 bg-gray-50 p-6 rounded-2xl">
          <h1 className="text-xl font-bold mb-2">{annonce.title}</h1>

          <p className="text-gray-500 text-sm mb-4">📍 {annonce.location}</p>

          <hr className="mb-4" />

          <p className="text-gray-700 text-sm leading-relaxed">
            {annonce.description}
          </p>
        </div>

        {/* USER */}
        <div className="bg-white p-5 rounded-2xl shadow-md h-fit">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={annonce.user?.avatar}
              className="w-12 h-12 rounded-full object-cover"
            />

            <div>
              <p className="font-semibold">{annonce.user?.name}</p>
              <p className="text-xs text-gray-500">
                Membre depuis {annonce.user?.memberSince}
              </p>
            </div>
          </div>

          <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
            Voir profil
          </button>
        </div>
      </div>
    </div>
  );
}
