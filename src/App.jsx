import { Routes, Route } from "react-router-dom";

import Accuiel from "./pages/Accuiel";
import Contact from "./pages/Contact";
import AjouterAnnonce from "./pages/AjouterAnnonce";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Chat from "./pages/Chat";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Annonces from "./pages/Annonces";
import CategoryPage from "./components/CategoryPage";
import Details from "./pages/Details";
import Dashboard from "./pages/Dashboard";
import EntreprisePage from "./pages/EntreprisePage";
import EntreprisesType from "./pages/EntreprisesType";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Accuiel />} />
      <Route path="/annonces" element={<Annonces />} />
      <Route path="/details/:id" element={<Details />} />
      <Route path="/annonce/:id" element={<Details />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/entreprise/:id" element={<EntreprisePage />} />
      <Route path="/entreprises/type/:type" element={<EntreprisesType />} />

      <Route path="/categories/:id" element={<CategoryPage />} />
      <Route path="/category/:id" element={<CategoryPage />} />

      <Route path="/contact" element={<Contact />} />
      <Route path="/AjouterAnnonce" element={<AjouterAnnonce />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/profile" element={<Profile />} />

      <Route path="/chat" element={<Chat />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;
