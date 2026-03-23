import { useSelector, useDispatch } from "react-redux";
import {
  markAsRead,
  deleteNotification,
  markAllAsRead,
} from "../store/appSlice";
import { Bell, Trash2, CheckCheck, Check, Inbox } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// ─── Animation Variants ───────────────────────────────────────────────────────
const itemVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.22, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] },
  }),
  exit: {
    opacity: 0,
    x: -20,
    scale: 0.97,
    transition: { duration: 0.18, ease: "easeIn" },
  },
};

const tabVariants = {
  hidden: { opacity: 0, y: 4 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

// ─── NotifItem Component ──────────────────────────────────────────────────────
function NotifItem({ notif, index, onMarkRead, onDelete }) {
  return (
    <motion.div
      layout
      custom={index}
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`group relative flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200
        ${
          notif.read
            ? "bg-white border-gray-100 hover:border-gray-200 hover:shadow-sm"
            : "bg-blue-50/60 border-blue-100 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100/50"
        }`}
    >
      {/* Unread dot */}
      {!notif.read && (
        <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-blue-500 ring-2 ring-white" />
      )}

      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <img
          src={notif.userImage}
          className="w-11 h-11 rounded-xl object-cover ring-2 ring-white shadow-sm"
          alt=""
        />
        {!notif.read && (
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-blue-500 rounded-full border-2 border-white" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pr-6">
        <p
          className={`text-sm font-semibold truncate ${notif.read ? "text-gray-700" : "text-gray-900"}`}
        >
          {notif.title}
        </p>
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-2 leading-relaxed">
          {notif.message}
        </p>
        <span className="text-[11px] text-gray-400 mt-1.5 block font-medium">
          {notif.time}
        </span>
      </div>

      {/* Actions — visible on hover */}
      <div className="absolute right-3 bottom-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        {!notif.read && (
          <button
            onClick={() => onMarkRead(notif.id)}
            title="Marquer comme lu"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
          >
            <Check size={11} />
            Lu
          </button>
        )}
        <button
          onClick={() => onDelete(notif.id)}
          title="Supprimer"
          className="p-1.5 rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Notifications() {
  const notifications = useSelector((state) => state.app.notifications);
  const dispatch = useDispatch();
  const [filter, setFilter] = useState("all");

  const unreadCount = notifications.filter((n) => !n.read).length;
  const filtered =
    filter === "unread" ? notifications.filter((n) => !n.read) : notifications;

  const tabs = [
    { id: "all", label: "Toutes", count: notifications.length },
    { id: "unread", label: "Non lues", count: unreadCount },
  ];

  return (
    <div className="min-h-screen bg-gray-50/80 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* ── Header ── */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-200">
                <Bell size={18} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                  Notifications
                </h1>
                <p className="text-xs text-gray-500 mt-0.5">
                  {unreadCount > 0
                    ? `${unreadCount} non lue${unreadCount > 1 ? "s" : ""}`
                    : "Tout est lu"}
                </p>
              </div>
            </div>

            {unreadCount > 0 && (
              <button
                onClick={() => dispatch(markAllAsRead())}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-100 transition-all duration-150 active:scale-95"
              >
                <CheckCheck size={15} />
                Tout marquer lu
              </button>
            )}
          </div>
        </div>

        {/* ── Card ── */}
        <div className="bg-white border border-gray-200/80 rounded-2xl shadow-lg shadow-gray-200/50 overflow-hidden">
          {/* Tabs */}
          <div className="flex items-center gap-1 p-2 border-b border-gray-100 bg-gray-50/60">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                  ${
                    filter === tab.id
                      ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                      : "text-gray-500 hover:text-gray-700 hover:bg-white/60"
                  }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span
                    className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full
                    ${
                      filter === tab.id
                        ? tab.id === "unread"
                          ? "bg-blue-100 text-blue-600"
                          : "bg-gray-100 text-gray-500"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* List */}
          <div className="p-3 max-h-[580px] overflow-y-auto space-y-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.length === 0 ? (
                <motion.div
                  key="empty"
                  variants={tabVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col items-center justify-center py-16 text-gray-400"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
                    <Inbox size={24} className="opacity-50" />
                  </div>
                  <p className="text-sm font-medium text-gray-500">
                    Aucune notification
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {filter === "unread"
                      ? "Tout est déjà lu 🎉"
                      : "Vous êtes à jour"}
                  </p>
                </motion.div>
              ) : (
                filtered.map((notif, i) => (
                  <NotifItem
                    key={notif.id}
                    notif={notif}
                    index={i}
                    onMarkRead={(id) => dispatch(markAsRead(id))}
                    onDelete={(id) => dispatch(deleteNotification(id))}
                  />
                ))
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          {filtered.length > 0 && (
            <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/40 flex items-center justify-between">
              <span className="text-xs text-gray-400">
                {filtered.length} notification{filtered.length > 1 ? "s" : ""}
              </span>
              <button
                onClick={() =>
                  filtered.forEach((n) => dispatch(deleteNotification(n.id)))
                }
                className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-500 font-medium transition-colors"
              >
                <Trash2 size={12} />
                Tout supprimer
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
