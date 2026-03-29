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
        // path: `/categories/${cat.id}`,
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
        // path: `/entreprises/${ent.id}`,
        // path: `/entreprise/${ent.id}`,
        path: `/entreprises/type/${ent.type}`,
      })),
    },
    { name: "Contact", path: "/contact" },
  ],
  notifications: fakeData.notifications || [],
  TESTIMONIALS: fakeData.TESTIMONIALS || [],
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

    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
    },
    deleteUser: (state, action) => {
  state.users = state.users.filter((u) => u.id !== action.payload);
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
  },
});

export const {
  addAnnonce,
  addUser,
  deleteUser,
  login,
  logout,
  addNotification,
  markAsRead,
  deleteNotification,
  markAllAsRead,
} = appSlice.actions;
export default appSlice.reducer;
