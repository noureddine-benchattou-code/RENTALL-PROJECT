import { useState } from "react";
import { Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

export default function Register() {
  const [accountType, setAccountType] = useState("user");

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    company_name: "",
    nom_commercial: "",
    adresse: "",
    email: "",
    telephone: "",
    password: "",
    password_confirmation: "",
    cin: null,
  });

  const [errors, setErrors] = useState({});
  const [registerSuccess, setRegisterSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "cin") setForm({ ...form, cin: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const validateForm = () => {
    let newErrors = {};

    if (accountType === "user") {
      if (!form.nom) newErrors.nom = "Le nom est obligatoire (ex: Dupont)";
      if (!form.prenom) newErrors.prenom = "Le prénom est obligatoire (ex: Jean)";
    }

    if (accountType === "entreprise") {
      if (!form.company_name)
        newErrors.company_name = "Le nom de l'entreprise est obligatoire (ex: MonEntreprise)";
      if (!form.nom_commercial)
        newErrors.nom_commercial = "Le nom commercial est obligatoire (ex: MonCommerce)";
      if (!form.adresse)
        newErrors.adresse = "L'adresse est obligatoire (ex: 123 Rue Exemple)";
    }

    if (!form.email)
      newErrors.email = "L'email est obligatoire (ex: user@mail.com)";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "L'email est invalide (ex: user@mail.com)";

    if (!form.telephone)
      newErrors.telephone = "Le téléphone est obligatoire (ex: +212 600000000)";

    if (!form.password)
      newErrors.password = "Le mot de passe est obligatoire";
    else if (form.password.length < 6)
      newErrors.password = "Le mot de passe doit contenir au moins 6 caractères";

    if (form.password !== form.password_confirmation)
      newErrors.password_confirmation = "Les mots de passe ne correspondent pas";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setRegisterSuccess(false);

    const formErrors = validateForm();
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      setErrors({});
      setRegisterSuccess(true);
      console.log("Inscription réussie:", form);
    }
  };

  const inputClass = (name) =>
    `w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 ${
      errors[name] ? "focus:ring-red-500 border-red-500" : "focus:ring-blue-400"
    }`;

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      <div
        className="fixed inset-0 z-0"
        style={{ background: "linear-gradient(135deg, #eef2ff, #f8fafc)" }}
      ></div>

      <div className="relative z-10 bg-white rounded-2xl shadow-xl flex w-full max-w-6xl min-h-[600px] overflow-hidden">
        {/* Left side */}
        <div className="hidden md:flex w-1/2 bg-gray-50 items-center justify-center">
          <img src="/rento.png" alt="RentAll" className="w-40" />
        </div>

        {/* Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <h2 className="text-2xl font-semibold mb-6">Créer un compte</h2>

          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setAccountType("user")}
              className={`w-1/2 py-2 rounded-md ${
                accountType === "user"
                  ? "bg-blue-100 text-blue-600 font-medium"
                  : "bg-gray-50"
              }`}
            >
              Utilisateur
            </button>
            <button
              onClick={() => setAccountType("entreprise")}
              className={`w-1/2 py-2 rounded-md ${
                accountType === "entreprise"
                  ? "bg-blue-100 text-blue-600 font-medium"
                  : "bg-gray-50"
              }`}
            >
              Entreprise
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* User fields */}
            {accountType === "user" && (
              <>
                <div className="flex gap-4">
                  <div className="w-1/2">
                    <input
                      name="nom"
                      placeholder="Entrez votre nom"
                      onChange={handleChange}
                      className={inputClass("nom")}
                    />
                    {errors.nom && <p className="text-red-500 text-sm">{errors.nom}</p>}
                  </div>
                  <div className="w-1/2">
                    <input
                      name="prenom"
                      placeholder="Entrez votre prénom"
                      onChange={handleChange}
                      className={inputClass("prenom")}
                    />
                    {errors.prenom && <p className="text-red-500 text-sm">{errors.prenom}</p>}
                  </div>
                </div>
              </>
            )}

            {/* Entreprise fields */}
            {accountType === "entreprise" && (
              <>
                <input
                  name="company_name"
                  placeholder="Nom de l'entreprise"
                  onChange={handleChange}
                  className={inputClass("company_name")}
                />
                {errors.company_name && <p className="text-red-500 text-sm">{errors.company_name}</p>}

                <input
                  name="nom_commercial"
                  placeholder="Nom commercial"
                  onChange={handleChange}
                  className={inputClass("nom_commercial")}
                />
                {errors.nom_commercial && <p className="text-red-500 text-sm">{errors.nom_commercial}</p>}

                <input
                  name="adresse"
                  placeholder="Adresse"
                  onChange={handleChange}
                  className={inputClass("adresse")}
                />
                {errors.adresse && <p className="text-red-500 text-sm">{errors.adresse}</p>}
              </>
            )}

            {/* Common fields */}
            <input
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className={inputClass("email")}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

            <input
              name="telephone"
              placeholder="+212 600000000"
              onChange={handleChange}
              className={inputClass("telephone")}
            />
            {errors.telephone && <p className="text-red-500 text-sm">{errors.telephone}</p>}

            <div className="flex gap-4">
              <input
                type="password"
                name="password"
                placeholder="Mot de passe"
                onChange={handleChange}
                className={inputClass("password")}
              />
              {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
            </div>

            <div className="flex gap-4">
              <input
                type="password"
                name="password_confirmation"
                placeholder="Confirmer le mot de passe"
                onChange={handleChange}
                className={inputClass("password_confirmation")}
              />
              {errors.password_confirmation && (
                <p className="text-red-500 text-sm">{errors.password_confirmation}</p>
              )}
            </div>

            <label className="border-2 border-dashed p-6 rounded-lg text-center cursor-pointer block">
              <p className="text-gray-500">{form.cin ? form.cin.name : "Upload photo"}</p>
              <input type="file" name="cin" onChange={handleChange} className="hidden" />
            </label>

            <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">
              S'inscrire
            </button>
          </form>

          {registerSuccess && (
            <p className="text-green-600 mt-2 font-semibold">Inscription réussie !</p>
          )}

          <div className="mt-4 flex justify-center">
            <GoogleLogin onSuccess={() => {}} onError={() => {}} />
          </div>

          <div className="mt-4 text-center">
            <span>Vous avez déjà un compte ? </span>
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Se connecter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}