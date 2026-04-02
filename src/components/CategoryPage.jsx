import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import MyNavbar from "../components/MyNavBar";
import CartAnnonce from "./CartAnnonce";
import Map from "./Map";
import SearchBar from "./SearchBar";

function CategoryPage() {
  const { id } = useParams();

  // Récupération des annonces et catégories depuis Redux
  const annonces = useSelector((state) => state.app.annonces);
  const categories = useSelector((state) => state.app.categories);

  const [filtered, setFiltered] = useState([]);

  // Récupérer la catégorie courante
  const currentCategory = categories?.find((c) => c.id === parseInt(id));

  // Filtrer les annonces selon la catégorie
  useEffect(() => {
    if (!annonces) return;
    const result = annonces.filter((item) => item.categoryId === parseInt(id));
    setFiltered(result);
  }, [annonces, id]);

  // Gestion de la recherche par localisation et prix
  const handleSearch = ({ location, priceMin, priceMax }) => {
    let result = annonces.filter((item) => item.categoryId === parseInt(id));

    if (location) {
      result = result.filter((item) =>
        item.Location.toLowerCase().includes(location.toLowerCase()),
      );
    }

    if (priceMin) {
      result = result.filter(
        (item) => parseInt(item.price) >= parseInt(priceMin),
      );
    }

    if (priceMax) {
      result = result.filter(
        (item) => parseInt(item.price) <= parseInt(priceMax),
      );
    }

    setFiltered(result);
  };

  // Préparer les données pour la Map
  const locations = filtered.map((item) => ({
    position: item.position,
    title: item.title,
    price: item.price,
    city: item.Location,
  }));

  return (
    <>
      <div className="p-10" style={{ marginTop: "40px" }}>
        {/* Nom de la catégorie */}
        <h1 className="text-2xl font-bold mb-2">
          {currentCategory?.name || `Catégorie ${id}`}
        </h1>

        {/* Nombre d'annonces */}
        <p className="text-gray-500 text-sm mb-6">
          {filtered.length} annonce{filtered.length !== 1 ? "s" : ""} trouvée
          {filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Carte avec les emplacements */}
        <Map locations={locations} />

        {/* Barre de recherche */}
        <SearchBar onSearch={handleSearch} />

        {/* Liste des annonces */}
        <div className="bg-gray-100 min-h-screen pt-6">
          {filtered.length > 0 ? (
            <CartAnnonce annonces={filtered} />
          ) : (
            <p className="text-center text-gray-500">Aucune annonce trouvée.</p>
          )}
        </div>
      </div>

      {/* Navbar */}
      <MyNavbar />
    </>
  );
}

export default CategoryPage;
