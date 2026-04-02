import { useSelector } from "react-redux";
import { Eye, Edit, Trash2, Users, Home, MapPin } from "lucide-react";
import { useDispatch } from "react-redux";
import { deleteUser } from "../store/appSlice";

export default function Dashboard() {
  const users = useSelector((state) => state.app.users);
  const annonces = useSelector((state) => state.app.annonces);
  const categories = useSelector((state) => state.app.categories);
  const dispatch = useDispatch();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-5 space-y-6">
        <h2 className="text-xl font-bold">Dashboard</h2>
        <nav className="space-y-3">
          <p className="hover:text-blue-400 cursor-pointer">Utilisateurs</p>
          <p className="hover:text-blue-400 cursor-pointer">Annonces</p>
          <p className="hover:text-blue-400 cursor-pointer">Messages</p>
          <p className="hover:text-blue-400 cursor-pointer">Paramètres</p>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card icon={<Users />} title="Utilisateurs" value={users.length} />
          <Card icon={<Home />} title="Annonces" value={annonces.length} />
          <Card icon={<MapPin />} title="Categories" value={categories.length} />
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Liste des utilisateurs</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
              + Ajouter
            </button>
          </div>

          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th>ID</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b hover:bg-gray-50">
                  <td>{user.id}</td>
                  <td className="flex items-center gap-2 py-2">
                    <img
                      src={user.avatar}
                      className="w-8 h-8 rounded-full"
                    />
                    {user.name}
                  </td>
                  <td>{user.email}</td>
                  <td className="flex gap-2">
                    <button className="p-2 bg-gray-100 rounded">
                      <Eye size={16} />
                    </button>
                    <button className="p-2 bg-gray-100 rounded">
                      <Edit size={16} />
                    </button>
                    <button
                    onClick={() => dispatch(deleteUser(user.id))}
                    className="p-2 bg-red-100 text-red-600 rounded"
                    >
                    <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

function Card({ icon, title, value }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow flex items-center gap-4">
      <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h3 className="text-xl font-bold">{value}</h3>
      </div>
    </div>
  );
}
