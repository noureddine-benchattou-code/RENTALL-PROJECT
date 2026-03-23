import { useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.nom) newErrors.nom = "Nom est obligatoire";
    if (!formData.prenom) newErrors.prenom = "Prénom est obligatoire";
    if (!formData.email) {
      newErrors.email = "Email est obligatoire";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email invalide";
    }
    if (!formData.message) newErrors.message = "Message est obligatoire";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await fetch("http://localhost:8000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      toast.success("Message envoyé avec succès ✅");

      setFormData({
        nom: "",
        prenom: "",
        email: "",
        message: "",
      });
    } catch (err) {
      toast.error("Erreur ❌");
    }
  };

  return (
    <div className="pt-32 min-h-screen bg-gray-50 px-4">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-7 md:ml-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Contactez-nous
          </h1>

          <p className="text-gray-500 max-w-md">
            Nous nous engageons à traiter les informations afin de vous
            contacter.
          </p>

          <div className="space-y-4 text-gray-700 text-lg">
            <p>📧 rentall-team@gmail.com</p>
            <p>📞 +212 647382901</p>
            <p>💼 rentall_45</p>
            <p>📸 rentall_45</p>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="bg-white p-10 rounded-3xl 
  shadow-[0_30px_80px_rgba(0,0,0,0.12)] 
  border border-gray-100 space-y-6 
  transform md:-translate-y-12 md:mb-10 md:mr-10"
        >
          <div className="grid md:grid-cols-2 gap-5">
            {/* NOM */}
            <div className="flex flex-col">
              <input
                type="text"
                name="nom"
                placeholder="Nom"
                value={formData.nom}
                onChange={handleChange}
                className="w-full px-5 py-4 rounded-xl 
        border border-gray-200 
        shadow-sm
        focus:outline-none 
        focus:ring-2 focus:ring-blue-500 
        focus:border-blue-500
        focus:shadow-lg
        hover:border-gray-300
        transition duration-300"
              />
              {errors.nom && (
                <span className="text-red-500 text-sm mt-1">{errors.nom}</span>
              )}
            </div>

            {/* PRENOM */}
            <div className="flex flex-col">
              <input
                type="text"
                name="prenom"
                placeholder="Prénom"
                value={formData.prenom}
                onChange={handleChange}
                className="w-full px-5 py-4 rounded-xl 
        border border-gray-200 
        shadow-sm
        focus:outline-none 
        focus:ring-2 focus:ring-blue-500 
        focus:border-blue-500
        focus:shadow-lg
        hover:border-gray-300
        transition duration-300"
              />
              {errors.prenom && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.prenom}
                </span>
              )}
            </div>
          </div>

          {/* EMAIL */}
          <div className="flex flex-col">
            <input
              type="text"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-5 py-4 rounded-xl 
      border border-gray-200 
      shadow-sm
      focus:outline-none 
      focus:ring-2 focus:ring-blue-500 
      focus:border-blue-500
      focus:shadow-lg
      hover:border-gray-300
      transition duration-300"
            />
            {errors.email && (
              <span className="text-red-500 text-sm mt-1">{errors.email}</span>
            )}
          </div>

          {/* MESSAGE */}
          <div className="flex flex-col">
            <textarea
              name="message"
              placeholder="Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-5 py-4 rounded-xl 
      border border-gray-200 
      shadow-sm
      focus:outline-none 
      focus:ring-2 focus:ring-blue-500 
      focus:border-blue-500
      focus:shadow-lg
      hover:border-gray-300
      transition duration-300"
            ></textarea>
            {errors.message && (
              <span className="text-red-500 text-sm mt-1">
                {errors.message}
              </span>
            )}
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-blue-600 hover:bg-blue-700 
    text-white py-4 rounded-xl 
    font-semibold shadow-lg hover:shadow-xl 
    transition duration-300"
          >
            envoyer
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
}
