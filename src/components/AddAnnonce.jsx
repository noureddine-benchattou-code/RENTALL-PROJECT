import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAnnonce } from "../store/appSlice";

export default function AddAnnonce() {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.app.categories);

  const [type, setType] = useState("propose");
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [availability, setAvailability] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [photos, setPhotos] = useState([]);
  const [boost, setBoost] = useState("normal");

  const handlePhotos = (e) => {
    const files = Array.from(e.target.files).slice(0, 10);
    setPhotos(files.map((file) => URL.createObjectURL(file)));
  };

  const handleSubmit = () => {
    if (!title || !price || !category || !description || !location) {
      alert("Veuillez remplir tous les champs obligatoires !");
      return;
    }

    const newAnnonce = {
      id: Date.now(),
      type,
      title,
      price,
      category,
      availability,
      description,
      location,
      boost,
      photos,
    };

    dispatch(addAnnonce(newAnnonce));

    setType("propose");
    setTitle("");
    setPrice("");
    setCategory("");
    setAvailability("");
    setDescription("");
    setLocation("");
    setPhotos([]);
    setBoost("normal");

    alert("Annonce ajoutée !");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center pt-24 px-4 sm:px-6 md:px-8">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow p-6 md:p-8">
        <h1 className="text-2xl font-bold text-center mb-2">
          Créer une annonce
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Publiez votre annonce en quelques étapes
        </p>

        {/* TYPE */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <label className="flex-1 cursor-pointer">
            <input
              type="radio"
              name="type"
              value="propose"
              checked={type === "propose"}
              onChange={() => setType("propose")}
              className="hidden peer"
            />
            <div className="p-5 border rounded-xl peer-checked:border-blue-500 peer-checked:bg-blue-50 transition">
              <h3 className="font-semibold">Je propose</h3>
            </div>
          </label>

          <label className="flex-1 cursor-pointer">
            <input
              type="radio"
              name="type"
              value="recherche"
              checked={type === "recherche"}
              onChange={() => setType("recherche")}
              className="hidden peer"
            />
            <div className="p-5 border rounded-xl peer-checked:border-green-500 peer-checked:bg-green-50 transition">
              <h3 className="font-semibold">Je recherche</h3>
            </div>
          </label>
        </div>

        {/* Photos Upload */}
        <h2 className="font-semibold mb-2">Photos (jusqu'à 10)</h2>
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center mb-6 cursor-pointer hover:bg-gray-50 relative">
          <p className="font-medium">📷 Ajouter des photos</p>
          <p className="text-sm text-gray-500">
            Glissez vos images ici ou cliquez pour télécharger
          </p>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handlePhotos}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        {photos.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-4">
            {photos.map((photo, idx) => (
              <img
                key={idx}
                src={photo}
                alt="preview"
                className="w-20 h-20 object-cover rounded-lg"
              />
            ))}
          </div>
        )}

        {/* Informations */}
        <h2 className="font-semibold mb-4">Informations</h2>
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <input
            type="text"
            placeholder="Titre de l'annonce"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 p-3 border rounded-lg"
          />
          <input
            type="number"
            placeholder="Prix"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="flex-1 p-3 border rounded-lg"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex-1 p-3 border rounded-lg"
          >
            <option value="">Choisir une catégorie</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="flex-1 p-3 border rounded-lg"
          >
            <option value="">Disponibilité</option>
            <option value="immédiate">Immédiante</option>
            <option value="semaine">Cette semaine</option>
          </select>
        </div>

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        />

        <input
          type="text"
          placeholder="Localisation"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full p-3 border rounded-lg mb-6"
        />

        {/* Boost */}
        <h2 className="font-semibold mb-4">Booster votre annonce</h2>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {["normal", "featured", "premium"].map((b) => (
            <div
              key={b}
              onClick={() => setBoost(b)}
              className={`flex-1 border rounded-xl p-4 text-center cursor-pointer ${
                boost === b ? "border-blue-500 bg-blue-50" : ""
              }`}
            >
              <p className="font-medium">
                {b === "normal"
                  ? "Annonce normale"
                  : b === "featured"
                    ? "Annonce mise en avant"
                    : "Annonce Premium"}
              </p>
              <span className="text-sm">
                {b === "normal"
                  ? "Gratuit"
                  : b === "featured"
                    ? "20 DH"
                    : "50 DH"}
              </span>
            </div>
          ))}
        </div>

        {/* Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Publier l'annonce
        </button>
      </div>
    </div>
  );
}
