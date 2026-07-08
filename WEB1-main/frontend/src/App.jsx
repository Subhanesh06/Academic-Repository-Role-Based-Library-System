import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './login.jsx';
import Face from './pages/Home.jsx';
import JANGO from './components/journal/JANGO.jsx';
import Add from './components/adder/Add.jsx';
import Home from './components/Home.jsx';
import Profile from './components/hero/Hero.jsx';
import Edit from './components/edit/edit.jsx'; // Import the edit component

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Face />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/JANGO" element={<JANGO />} />
        <Route path="/Add" element={<Add />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/edit/:id" element={<Edit />} /> {/* Add this route */}
      </Routes>
    </Router>
  );
}

export default App;
