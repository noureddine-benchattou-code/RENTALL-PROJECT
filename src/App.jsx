import { Routes, Route } from "react-router-dom";

import Accuiel from "./pages/Accuiel";
import Contact from "./pages/Contact";
import AjouterAnnonce from "./pages/AjouterAnnonce";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Chat from './pages/Chat';
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Accuiel />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/AjouterAnnonce" element={<AjouterAnnonce />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/profile" element={<Profile />} />
    <Route path="/chat" element={<Chat />} />
     <Route path="/login" element={<Login/>} />
     <Route path="/register" element={<Register/>} />
    </Routes>
  );
}

export default App;
