import React from 'react';
// Corrected: Removed quotes around component names and fixed paths
import MyNavbar from "../components/MyNavbar"; 
import Mychat from "../components/Mychat";

function Chat() {
  return (
    // Used a React Fragment <> to wrap multiple components
    <>
      <MyNavbar />  
      <Mychat />
    </>
  );
}

export default Chat;