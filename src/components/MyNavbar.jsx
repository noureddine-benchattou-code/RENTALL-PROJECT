import { useState, useRef, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Bell,
  LogOut,
  Settings,
  User,
  Plus,
  MessageCircle,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import image from "../assets/rentall-removebg-preview.png";

// ─── Animation Variants ─────────────────────────────────────────────
const dropdownVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.18 } },
  exit: { opacity: 0, y: 6, scale: 0.97, transition: { duration: 0.13 } },
};

const mobileMenuVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: { opacity: 1, height: "auto", transition: { duration: 0.25 } },
  exit: { opacity: 0, height: 0, transition: { duration: 0.18 } },
};

// ─── useClickOutside hook ─────────────────────────────────────────
function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler(e);
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
}

// ─── NavItem Component ─────────────────────────────────────────────
function NavItem({ item, location }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  const hasRealPage = !!item.path;
  const isActiveMain = hasRealPage && location.pathname === item.path;
  const isActiveSub =
    item.subMenu && item.subMenu.some((sub) => location.pathname === sub.path);
  const active = isActiveMain || isActiveSub;

  const showUnderline = active;

  return (
    <div ref={ref} className="relative group">
      {item.subMenu ? (
        <button
          onClick={() => setOpen((p) => !p)}
          className={`relative flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
        ${active ? "text-gray-700" : "text-gray-600 hover:text-blue-500"}`}
        >
          <span className="relative inline-block w-full text-center">
            {item.name}
            {showUnderline && (
              <span className="absolute left-1/2 bottom-0 -translate-x-1/2 -mb-1 h-0.5 w-4/5 bg-blue-500 rounded-full transition-all duration-300" />
            )}
          </span>
          <ChevronDown
            size={13}
            className={`ml-1 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            } ${active ? "text-gray-700" : "group-hover:text-blue-500"}`}
          />
        </button>
      ) : (
        <Link
          to={item.path}
          className={`relative flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
        ${active ? "text-gray-700" : "text-gray-600 hover:text-blue-500"}`}
        >
          <span className="relative inline-block w-full text-center">
            {item.name}
            {showUnderline && (
              <span className="absolute left-1/2 bottom-0 -translate-x-1/2 -mb-1 h-0.5 w-4/5 bg-blue-500 rounded-full transition-all duration-300" />
            )}
          </span>
        </Link>
      )}

      <AnimatePresence>
        {item.subMenu && open && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-100 shadow-xl rounded-xl p-1.5 z-50"
          >
            {item.subMenu.map((sub) => {
              const subActive = location.pathname === sub.path;
              return (
                <Link
                  key={sub.name}
                  to={sub.path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-all duration-150
                    ${subActive ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"}`}
                >
                  <span className="text-base">{sub.icon}</span>
                  {sub.name}
                  {subActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500" />
                  )}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── NotifPanel Component ─────────────────────────────────────────
function NotifPanel({ notifications, unread }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className={`relative p-2 rounded-xl transition-all duration-200
          ${open ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"}`}
      >
        <Bell size={19} />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full ring-2 ring-white">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute right-0 mt-2 w-96 bg-white border border-gray-100 shadow-2xl shadow-gray-200/70 rounded-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900 text-sm">
                  Notifications
                </h3>
                {unread > 0 && (
                  <span className="text-[11px] font-semibold bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
                    {unread} new
                  </span>
                )}
              </div>
              <button className="text-xs text-blue-600 font-medium hover:underline">
                Tout lire
              </button>
            </div>

            {/* List */}
            <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-gray-400">
                  <Bell size={28} className="mb-2 opacity-30" />
                  <p className="text-sm">Aucune notification</p>
                </div>
              ) : (
                notifications.slice(0, 10).map((notif) => (
                  <div
                    key={notif.id}
                    className={`flex gap-3 px-4 py-3.5 cursor-pointer transition-colors hover:bg-gray-50
                      ${!notif.read ? "bg-blue-50/50" : ""}`}
                  >
                    <img
                      src={notif.userImage}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-white flex-shrink-0"
                      alt=""
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">
                        {notif.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                        {notif.message}
                      </p>
                      <span className="text-[11px] text-gray-400 mt-1 block">
                        {notif.time}
                      </span>
                    </div>
                    {!notif.read && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1.5" />
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100">
              <Link
                to="/notifications"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center py-3 text-sm text-blue-600 font-medium hover:bg-gray-50 transition-colors"
              >
                Voir toutes les notifications
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── UserMenu Component ─────────────────────────────────────────
function UserMenu({ user }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  if (!user) {
    return (
      <Link
        to="/login"
        className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg shadow-sm hover:bg-blue-700 transition-all duration-150"
      >
        Se connecter
      </Link>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-xl border transition-all duration-200
          ${open ? "border-blue-200 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"}`}
      >
        {user.avatar ? (
          <img
            src={user.avatar}
            className="w-7 h-7 rounded-lg object-cover"
            alt={user.name}
          />
        ) : (
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">
              {user.name?.[0]?.toUpperCase()}
            </span>
          </div>
        )}
        <span className="text-sm font-medium text-gray-700">{user.name}</span>
        <ChevronDown
          size={13}
          className={`text-gray-400 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute right-0 mt-2 w-52 bg-white border border-gray-100 shadow-xl rounded-xl p-1.5 z-50"
          >
            {/* User info */}
            <div className="px-3 py-2.5 mb-1">
              <p className="text-sm font-semibold text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
            <div className="h-px bg-gray-100 mx-1 mb-1" />

            <Link
              to="/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <User size={15} className="text-gray-400" /> Mon profil
            </Link>
            <Link
              to="/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <Settings size={15} className="text-gray-400" /> Paramètres
            </Link>
            <div className="h-px bg-gray-100 mx-1 my-1" />
            <button
              onClick={() => setOpen(false)}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-red-500 hover:bg-red-50 transition-colors"
            >
              <LogOut size={15} /> Se déconnecter
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Navbar ──────────────────────────────────────────────────────
export default function MyNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileDropdowns, setMobileDropdowns] = useState({});

  const location = useLocation();
  const navRef = useRef(null);

  const navItems = useSelector((state) => state.app.navItems) || [];
  const notifications = useSelector((state) => state.app.notifications) || [];
  const user = useSelector((state) => state.app.user) || null;
  const unread = notifications.filter((n) => !n.read).length;
  const categories = useSelector((state) => state.app.categories) || [];

  const dynamicNavItems = navItems.map((item) => {
    if (item.name === "Categories") {
      return {
        ...item,
        subMenu: categories.map((cat) => ({
          name: cat.name,
          path: `/category/${cat.id}`,
          icon: cat.icon,
        })),
      };
    }
    return item;
  });

  useEffect(() => {
    setMenuOpen(false);
    setMobileDropdowns({});
  }, [location.pathname]);

  useClickOutside(navRef, () => setMenuOpen(false));

  const isActive = useCallback(
    (item) => {
      if (item.subMenu)
        return item.subMenu.some((sub) =>
          location.pathname.startsWith(sub.path),
        );
      return item.path === "/"
        ? location.pathname === "/"
        : location.pathname.startsWith(item.path);
    },
    [location.pathname],
  );

  const toggleMobileDropdown = (name) =>
    setMobileDropdowns((prev) => ({ ...prev, [name]: !prev[name] }));

  return (
    <div
      ref={navRef}
      className="fixed top-0 w-full z-50 flex flex-col items-center"
    >
      {/* ── Desktop Navbar ── */}
      <nav
        className="flex items-center justify-between w-full max-w-7xl mx-4 mt-3 px-4 py-2.5
  bg-white/80 border-gray-200/30 rounded-xl shadow-xl shadow-gray-500/10"
      >
        {/* Logo */}
        <Link to="/" className="flex items-center flex-shrink-0">
          <img src={image} className="h-11 object-contain" alt="RentAll" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {dynamicNavItems.map((item) => (
            <NavItem key={item.name} item={item} location={location} />
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 ">
          {/* Chat Icon */}
          <Link to="/chat">
            <div className="hidden lg:block">
              <button
                className={`relative p-2 rounded-xl border transition-all duration-200
        ${
          location.pathname.startsWith("/chat")
            ? "bg-blue-50 text-blue-600 border-blue-200"
            : "border-gray-200 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
        }`}
              >
                <MessageCircle size={18} />
              </button>
            </div>
          </Link>
          {/* Notifications */}
          <div className="hidden lg:block">
            <NotifPanel notifications={notifications} unread={unread} />
          </div>

          {/* Ajouter */}
          <Link
            to="/AjouterAnnonce"
            className="flex items-center ml-4 gap-1.5 px-3.5 py-2 bg-green-600 text-white text-sm font-semibold rounded-lg shadow-sm shadow-emerald-200 hover:bg-emerald-700 active:scale-95 transition-all duration-150"
          >
            <Plus size={15} />
            <span className="hidden sm:inline">Ajouter annonce</span>
            <span className="sm:hidden">Ajouter</span>
          </Link>

          {/* User Menu */}
          <div className="hidden lg:block">
            <UserMenu user={user} />
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen((p) => !p)}
            className="lg:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={menuOpen ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-7xl px-4 lg:hidden"
          >
            <div className="bg-white border border-gray-200 rounded-2xl shadow-xl shadow-gray-200/60 overflow-hidden mt-1.5">
              <div className="p-2 flex flex-col gap-1">
                {/* Chat button */}
                <Link to="/chat">
                  <div className="hidden lg:block">
                    <button
                      className={`relative p-2 rounded-xl border transition-all duration-200
        ${
          location.pathname.startsWith("/chat")
            ? "bg-blue-50 text-blue-600 border-blue-200"
            : "border-gray-200 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
        }`}
                    >
                      <MessageCircle size={18} />
                    </button>
                  </div>
                </Link>
                {/* Notifications */}
                <NotifPanel notifications={notifications} unread={unread} />

                {/* User menu */}
                <UserMenu user={user} />

                {/* Nav items */}
                {dynamicNavItems.map((item) => (
                  <div key={item.name} className="flex flex-col gap-0.5">
                    {item.subMenu ? (
                      <>
                        <button
                          onClick={() => toggleMobileDropdown(item.name)}
                          className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm font-medium w-full
                            ${isActive(item) ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"}`}
                        >
                          {item.name}
                          <ChevronDown
                            size={12}
                            className={`transition-transform duration-300 ${
                              mobileDropdowns[item.name] ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileDropdowns[item.name] && (
                            <motion.div
                              variants={mobileMenuVariants}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                              className="flex flex-col pl-6 gap-1.5 pb-2"
                            >
                              {item.subMenu.map((sub) => (
                                <Link
                                  key={sub.name}
                                  to={sub.path}
                                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50`}
                                >
                                  {sub.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.path}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50
                          ${isActive(item) ? "bg-blue-50 text-blue-600" : ""}`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
