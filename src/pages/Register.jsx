import { useState } from "react";
import { Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

export default function Register() {
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    genre: "",
    password: "",
    password_confirmation: "",
    cin: null, // Champ carte nationale facultatif
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "cin") {
      setForm({ ...form, cin: files[0] || null });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.nom.trim()) newErrors.nom = "Le nom est obligatoire (ex: Dupont)";
    if (!form.prenom.trim()) newErrors.prenom = "Le prénom est obligatoire (ex: Marie)";
    if (!form.email.trim()) newErrors.email = "L'email est obligatoire (ex: exemple@mail.com)";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email invalide (ex: utilisateur@domaine.com)";
    if (!form.telephone.trim()) newErrors.telephone = "Le téléphone est obligatoire (ex: +212600000000)";
    else if (!/^\+?\d{8,15}$/.test(form.telephone)) newErrors.telephone = "Format téléphone invalide (ex: +212600000000)";
    if (!form.genre) newErrors.genre = "Le genre est obligatoire (choisir Homme ou Femme)";
    if (!form.password) newErrors.password = "Le mot de passe est obligatoire (min 6 caractères)";
    if (form.password && form.password.length < 6) newErrors.password = "Mot de passe trop court (minimum 6 caractères)";
    if (form.password !== form.password_confirmation) newErrors.password_confirmation = "Les mots de passe ne correspondent pas";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validateForm();
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      console.log("Register form data:", form);
      if (form.cin) console.log("Fichier CIN:", form.cin.name);
      // Ici, envoyer le formulaire au backend
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-xl shadow-lg flex w-[900px] overflow-hidden">
        {/* Logo */}
        <div className="w-1/2 bg-white flex items-center justify-center">
          <img src="rento.png" alt="RentAll" className="w-32" />
        </div>

        {/* Formulaire */}
        <div className="w-1/2 p-10">
          <h2 className="text-xl font-semibold mb-6">Créez votre compte !</h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            {/* Nom */}
            <div className="col-span-1">
              <input
                name="nom"
                placeholder="Nom"
                onChange={handleChange}
                className={`border p-2 rounded w-full focus:outline-none focus:ring-2 ${
                  errors.nom ? "focus:ring-red-500 border-red-500" : "focus:ring-blue-400"
                }`}
              />
              {errors.nom && <p className="text-red-500 text-sm">{errors.nom}</p>}
            </div>

            {/* Prénom */}
            <div className="col-span-1">
              <input
                name="prenom"
                placeholder="Prénom"
                onChange={handleChange}
                className={`border p-2 rounded w-full focus:outline-none focus:ring-2 ${
                  errors.prenom ? "focus:ring-red-500 border-red-500" : "focus:ring-blue-400"
                }`}
              />
              {errors.prenom && <p className="text-red-500 text-sm">{errors.prenom}</p>}
            </div>

            {/* Email */}
            <div className="col-span-2">
              <input
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className={`border p-2 rounded w-full focus:outline-none focus:ring-2 ${
                  errors.email ? "focus:ring-red-500 border-red-500" : "focus:ring-blue-400"
                }`}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            {/* Téléphone */}
            <div className="col-span-2">
              <input
                name="telephone"
                placeholder="Téléphone"
                onChange={handleChange}
                className={`border p-2 rounded w-full focus:outline-none focus:ring-2 ${
                  errors.telephone ? "focus:ring-red-500 border-red-500" : "focus:ring-blue-400"
                }`}
              />
              {errors.telephone && <p className="text-red-500 text-sm">{errors.telephone}</p>}
            </div>

            {/* Genre */}
            <div className="col-span-2">
              <select
                name="genre"
                onChange={handleChange}
                className={`border p-2 rounded w-full focus:outline-none focus:ring-2 ${
                  errors.genre ? "focus:ring-red-500 border-red-500" : "focus:ring-blue-400"
                }`}
              >
                <option value="">Genre</option>
                <option value="homme">Homme</option>
                <option value="femme">Femme</option>
              </select>
              {errors.genre && <p className="text-red-500 text-sm">{errors.genre}</p>}
            </div>

            {/* Mot de passe */}
            <div className="col-span-1 relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Mot de passe"
                onChange={handleChange}
                className={`border p-2 rounded w-full focus:outline-none focus:ring-2 ${
                  errors.password ? "focus:ring-red-500 border-red-500" : "focus:ring-blue-400"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? "👁" : "🙈"}
              </button>
              {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
            </div>

            {/* Confirmer mot de passe */}
            <div className="col-span-1 relative">
              <input
                type={showPasswordConfirm ? "text" : "password"}
                name="password_confirmation"
                placeholder="Confirmer"
                onChange={handleChange}
                className={`border p-2 rounded w-full focus:outline-none focus:ring-2 ${
                  errors.password_confirmation ? "focus:ring-red-500 border-red-500" : "focus:ring-blue-400"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                className="absolute right-2 top-2 text-gray-500 hover:text-gray-700"
              >
                {showPasswordConfirm ? "👁" : "🙈"}
              </button>
              {errors.password_confirmation && (
                <p className="text-red-500 text-sm">{errors.password_confirmation}</p>
              )}
            </div>

            {/* Champ CIN PDF facultatif */}
            <div className="col-span-2">
              <label className="flex items-center justify-between border p-2 rounded cursor-pointer bg-gray-50 hover:bg-gray-100">
                <span className="text-gray-700">
                  {form.cin
                    ? form.cin.name
                    : "Télécharger votre carte nationale (PDF) – Facultatif"}
                </span>
                <input
                  type="file"
                  name="cin"
                  accept="application/pdf"
                  onChange={handleChange}
                  className="hidden"
                />
                <span className="ml-2 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition">
                  Parcourir
                </span>
              </label>
            </div>

            {/* Bouton */}
            <button className="col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
              S'inscrire
            </button>
          </form>

          {/* Google OAuth */}
          <div className="mt-6 flex justify-center">
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                console.log("Google register success:", credentialResponse);
              }}
              onError={() => {
                console.log("Google login failed");
              }}
            />
          </div>

          {/* Link vers Login */}
          <div className="mt-4 text-center">
            <span>Vous avez déjà un compte ? </span>
            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:underline"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}