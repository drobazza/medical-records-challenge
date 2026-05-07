import { useState } from 'react'
import './App.css'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import UserListPage from "./pages/UserListPage";


function App() {
 

  return (
    <>
   
    <ToastContainer position="top-right" autoClose={3000} />
    
 <h1>Registros Médicos</h1>
    {/*     <div className="App">
      <h1>Medical Records Challenge</h1>
      <p>Frontend initialized successfully!</p>
      <button onClick={() => setCount((count) => count + 1)}>
        Count is: {count}
      </button>
      
    </div> */}

      <BrowserRouter>
      <Routes>

        <Route path="/" element={<UserListPage />} />

       {/*  <Route
          path="/users/:id/medical-history"
          element={<UserMedicalHistoryPage />}
        /> */}

      </Routes>
    </BrowserRouter>
    </>
   
  )
}

export default App
