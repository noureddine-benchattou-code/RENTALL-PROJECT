// src/store/appSlice.js
import { createSlice } from "@reduxjs/toolkit";
import fakeData from "/data/fakeData.json";

const initialState = {
  users: fakeData.users || [],
  categories: fakeData.categories || [],
  entreprises: fakeData.entreprises || [],
  annonces: fakeData.annonces || [],
  navItems: [
    { name: "Accueil", path: "/" },
    {
      name: "Categories",
      path: "/categories",
      subMenu: fakeData.categories.map((cat) => ({
        name: cat.name,
        icon: cat.icon,
        path: `/category/${cat.id}`,
      })),
    },
    { name: "Annonces", path: "/annonces" },
    {
      name: "Entreprises",
      path: "/entreprises",
      subMenu: fakeData.entreprises.map((ent) => ({
        name: ent.name,
        icon: ent.icon,
        path: `/entreprises/type/${ent.type}`,
      })),
    },
    { name: "Contact", path: "/contact" },
  ],
  notifications: fakeData.notifications || [],
  TESTIMONIALS: fakeData.TESTIMONIALS || [],
  messages: fakeData.messages || [],
  activeChatUser: null,
  user: null,

  // ✅ FILTERS — كاملين
  filters: {
    search: "",
    city: "",
    minPrice: "",
    maxPrice: "",
  },

  // ✅ MAP
  activePin: null,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    // ─── ANNONCES ───────────────────────────────────
    addAnnonce: (state, action) => {
      state.annonces.push(action.payload);
    },

    // ─── USERS ──────────────────────────────────────
    addUser: (state, action) => {
      state.users.push(action.payload);
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
    },

    // ─── AUTH ───────────────────────────────────────
    login: (state, action) => {
      state.user = state.users.find((u) => u.id === action.payload);
    },
    logout: (state) => {
      state.user = null;
    },

    // ─── NOTIFICATIONS ──────────────────────────────
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
    },
    markAsRead: (state, action) => {
      const notif = state.notifications.find((n) => n.id === action.payload);
      if (notif) notif.read = true;
    },
    markAllAsRead: (state) => {
      state.notifications.forEach((n) => {
        n.read = true;
      });
    },
    deleteNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload,
      );
    },

    // ─── MESSENGER ──────────────────────────────────
    sendMessage: (state, action) => {
      const newMessage = {
        id:
          state.messages.length > 0
            ? Math.max(...state.messages.map((m) => m.id)) + 1
            : 1,
        senderId: action.payload.senderId,
        receiverId: action.payload.receiverId,
        text: action.payload.text,
        timestamp: new Date().toISOString(),
        read: false,
      };
      state.messages.push(newMessage);
    },
    markMessageAsRead: (state, action) => {
      const message = state.messages.find((m) => m.id === action.payload);
      if (message) message.read = true;
    },
    setActiveChatUser: (state, action) => {
      state.activeChatUser = action.payload;
    },

    // ─── FILTERS (Header + MyAnnonce) ───────────────
    setSearch: (state, action) => {
      state.filters.search = action.payload;
    },
    setCity: (state, action) => {
      state.filters.city = action.payload;
    },
    setMinPrice: (state, action) => {
      state.filters.minPrice = action.payload;
    },
    setMaxPrice: (state, action) => {
      state.filters.maxPrice = action.payload;
    },

    // ─── MAP ────────────────────────────────────────
    setActivePin: (state, action) => {
      state.activePin = action.payload;
    },
  },
});

export const {
  // Annonces
  addAnnonce,
  // Users
  addUser,
  deleteUser,
  // Auth
  login,
  logout,
  // Notifications
  addNotification,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  // Messenger
  sendMessage,
  markMessageAsRead,
  setActiveChatUser,
  // Filters
  setSearch,
  setCity,
  setMinPrice,
  setMaxPrice,
  // Map
  setActivePin,
} = appSlice.actions;

export default appSlice.reducer;
