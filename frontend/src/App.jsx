import React from 'react'
import CreateEvent from './pages/CreateEvent'
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ScanEvent from './pages/ScanEvent';

const App = () => {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<CreateEvent />} />
        <Route path="/scan/:id" element={<ScanEvent />} />
      </Routes>
    </>

  )
}

export default App