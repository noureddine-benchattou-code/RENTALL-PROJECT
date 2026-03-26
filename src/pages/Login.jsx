import { useState } from "react";
import { Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

const fakeUsersDB = [
  { email: "user1@mail.com", password: "password123" },
  { email: "user2@mail.com", password: "abcd1234" },
];

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loginSuccess, setLoginSuccess] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validateForm = () => {
    const newErrors = {};
    if (!form.email.trim())
      newErrors.email = "L'email est obligatoire (ex: user@mail.com)";
    if (!form.password)
      newErrors.password = "Le mot de passe est obligatoire";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoginSuccess(false);

    const formErrors = validateForm();
    setErrors(formErrors);

    if (Object.keys(formErrors).length === 0) {
      const user = fakeUsersDB.find((u) => u.email === form.email);

      if (!user) {
        setErrors({ email: "Utilisateur non trouvé" });
        return;
      }

      if (user.password !== form.password) {
        setErrors({ password: "Mot de passe incorrect" });
        return;
      }

      setErrors({});
      setLoginSuccess(true);
      console.log("Utilisateur connecté:", user);
    }
  };

  const handleGoogleSuccess = (credentialResponse) => {
    console.log("Google login success:", credentialResponse);
  };

  const handleGoogleError = () => {
    console.log("Google login failed");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      {/* Background plein écran */}
      <div
        className="fixed inset-0 z-0"
        style={{
          background: "linear-gradient(135deg, #eef2ff, #f8fafc)",
        }}
      ></div>

      {/* Card principale */}
      <div className="relative z-10 bg-white rounded-2xl shadow-xl flex w-full max-w-6xl min-h-[500px] overflow-hidden">
        
        {/* Left (Logo / Image) */}
        <div className="hidden md:flex w-1/2 bg-gray-50 items-center justify-center">
          <img src="/rento.png" alt="RentAll" className="w-40" />
        </div>

        {/* Right (Form) */}
        <div className="w-full md:w-1/2 p-8 md:p-12"><br></br>
          <h2 className="text-2xl font-semibold mb-6">
            Bienvenue à nouveau !
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className={`w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "focus:ring-red-500 border-red-500"
                    : "focus:ring-blue-400"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <input
                type="password"
                name="password"
                placeholder="Mot de passe"
                onChange={handleChange}
                className={`w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 ${
                  errors.password
                    ? "focus:ring-red-500 border-red-500"
                    : "focus:ring-blue-400"
                }`}
              />
              {errors.password && (
                <p className="text-red-500 text-sm">{errors.password}</p>
              )}
            </div>

            {/* Button */}
            <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">
              Se connecter
            </button>
          </form>

          {/* Success */}
          {loginSuccess && (
            <p className="text-green-600 mt-2 font-semibold">
              Connexion réussie !
            </p>
          )}

          {/* Google */}
          <div className="mt-4 flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
            />
          </div>

          {/* Register link */}
          <div className="mt-4 text-center">
            <span>Pas encore de compte ? </span>
            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              S'inscrire
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}