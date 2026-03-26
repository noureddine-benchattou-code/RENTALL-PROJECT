// src/store/appSlice.js
import { createSlice } from "@reduxjs/toolkit";
import fakeData from "/data/fakeData.json"; // JSON ديالك في src/data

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
        path: `/categories/${cat.id}`,
      })),
    },
    { name: "Annonces", path: "/annonces" },
    {
      name: "Entreprises",
      path: "/entreprises",
      subMenu: fakeData.entreprises.map((ent) => ({
        name: ent.name,
        icon: ent.icon,
        path: `/entreprises/${ent.id}`,
      })),
    },
    { name: "Contact", path: "/contact" },
  ],
  notifications: fakeData.notifications || [],
  TESTIMONIALS: fakeData.TESTIMONIALS || [],
  
  // ✅ MESSENGER STATE ADDED HERE
  messages: fakeData.messages || [], 
  activeChatUser: null,
  user: null, // Adding this since login/logout uses it!
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    addAnnonce: (state, action) => {
      state.annonces.push(action.payload);
    },

    addUser: (state, action) => {
      state.users.push(action.payload);
    },

    // ✅ LOGIN
    login: (state, action) => {
      // action.payload = id utilisateur
      state.user = state.users.find((u) => u.id === action.payload);
    },

    // ✅ LOGOUT
    logout: (state) => {
      state.user = null;
    },

    // ✅ NOTIFICATIONS
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
    },

    markAsRead: (state, action) => {
      const notif = state.notifications.find((n) => n.id === action.payload);
      if (notif) notif.read = true;
    },

    deleteNotification: (state, action) => {
      state.notifications = state.notifications.filter(
        (n) => n.id !== action.payload,
      );
    },

    markAllAsRead: (state) => {
      state.notifications.forEach((n) => {
        n.read = true;
      });
    },

    // ✅ MESSENGER REDUCERS
    sendMessage: (state, action) => {
      const newMessage = {
        id: state.messages.length > 0 ? Math.max(...state.messages.map(m => m.id)) + 1 : 1,
        senderId: action.payload.senderId,
        receiverId: action.payload.receiverId,
        text: action.payload.text,
        timestamp: new Date().toISOString(),
        read: false,
      };
      state.messages.push(newMessage);
    },

    markMessageAsRead: (state, action) => {
      const message = state.messages.find(m => m.id === action.payload);
      if (message) {
        message.read = true;
      }
    },

    setActiveChatUser: (state, action) => {
      state.activeChatUser = action.payload;
    }
  },
});

export const {
  addAnnonce,
  addUser,
  login,
  logout,
  addNotification,
  markAsRead,
  deleteNotification,
  markAllAsRead,
  sendMessage,          // Exported messenger action
  markMessageAsRead,    // Exported messenger action
  setActiveChatUser     // Exported messenger action
} = appSlice.actions;

export default appSlice.reducer;