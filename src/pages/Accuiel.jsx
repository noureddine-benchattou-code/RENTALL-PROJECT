import Header from "../components/Header";
import MyNavbar from "../components/MyNavBar";
import CartAnnonce from "../components/CartAnnonce";
import DetailsAnnonce from "../components/DetailsAnnonce";
import Footer from "../components/Footer";
import { Routes, Route } from "react-router-dom";
import Testimonials from "../components/Testimonials";
import CTABanner from "../components/CTABanner";
import { useSelector } from "react-redux";
function Accuiel() {
  const annonces = useSelector((state) => state.app.annonces); 
  return (
    <>
      <MyNavbar />
      <Header />

      <Routes>
        {/* <Route path="/" element={<CartAnnonce />} /> */}
        <Route path="/" element={<CartAnnonce annonces={annonces} />} />
        <Route path="/annonce/:id" element={<DetailsAnnonce />} />
      </Routes>
      <CTABanner />
      <Testimonials />
      <Footer />
    </>
  );
}

export default Accuiel;
