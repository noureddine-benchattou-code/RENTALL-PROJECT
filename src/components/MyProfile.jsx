import { useState, useRef, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { login } from "../store/appSlice";

const MyProfile = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.app.user);
  const users = useSelector((state) => state.app.users); // tous les utilisateurs

  // Si aucun user connecté, on prend le premier user comme demo
  const currentUser = user || users[0] || null;

  const [editing, setEditing] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [avatar, setAvatar] = useState(currentUser?.avatar || null);
  const [draft, setDraft] = useState({ ...currentUser });

  const fileRef = useRef();

  useEffect(() => {
    // Update draft quand currentUser change
    setDraft({ ...currentUser });
    setAvatar(currentUser?.avatar || null);
  }, [currentUser]);

  const handleSave = () => {
    const updatedUser = { ...draft, avatar };
    dispatch(login(updatedUser)); // update Redux
    setEditing(false);
    setShowPhone(false);
    alert("Profil enregistré !");
  };

  const handleCancel = () => {
    setDraft({ ...currentUser });
    setAvatar(currentUser?.avatar || null);
    setEditing(false);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) setAvatar(URL.createObjectURL(file));
  };

  const maskPhone = (p) => {
    if (!p || p.length <= 2) return p || "";
    return p.slice(0, 2) + "*".repeat(p.length - 2);
  };

  if (!currentUser)
    return (
      <div className="p-4 text-center text-red-600">
        Aucun utilisateur disponible
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        {/* Avatar + Header */}
        <div className="flex items-center gap-4 mb-6">
          <div
            className="relative cursor-pointer"
            onClick={() => fileRef.current.click()}
          >
            <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center text-2xl">
              {avatar ? (
                <img
                  src={avatar}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                "🧑"
              )}
            </div>
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">
              ✏
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-gray-900">{draft.name}</div>
            <div className="text-gray-500 text-sm">{draft.email}</div>
          </div>
        </div>

        {/* Fields */}
        <div className="space-y-4 mb-6">
          {["name", "email", "phone", "address"].map((key) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <span className="w-36 text-gray-700 capitalize">{key}</span>
              {editing ? (
                <input
                  type="text"
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-200 outline-none"
                  value={draft[key]}
                  onChange={(e) =>
                    setDraft({ ...draft, [key]: e.target.value })
                  }
                />
              ) : (
                <div className="flex-1 flex items-center justify-between">
                  <span className="text-gray-900">
                    {key === "phone"
                      ? showPhone
                        ? draft.phone
                        : maskPhone(draft.phone)
                      : draft[key]}
                  </span>
                  {key === "phone" && !editing && (
                    <button
                      className="ml-2 text-blue-600 text-sm px-2 py-1 rounded hover:bg-blue-100"
                      onClick={() => setShowPhone(!showPhone)}
                    >
                      {showPhone ? "Cacher" : "Voir"}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        {editing ? (
          <div className="flex justify-center gap-3">
            <button
              onClick={handleCancel}
              className="px-6 py-2 bg-gray-200 rounded-lg"
            >
              Annuler
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Enregistrer
            </button>
          </div>
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Modifier
          </button>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
