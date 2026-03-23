import React from "react";
import MyNavbar from "../components/MyNavBar";
import MyContact from "../components/MyContact";
import { Toaster } from "react-hot-toast";
function Contact() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#333",
            color: "#fff",
            borderRadius: "10px",
            padding: "12px 16px",
          },
        }}
      />

      <MyNavbar />
      <MyContact />
    </>
  );
}

export default Contact;
