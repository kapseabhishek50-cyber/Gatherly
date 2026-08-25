import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import HomePage from './pages/home/HomePage';
import Navbar from './pages/Navbar';
import Footer from './pages/Footer';
import Authentication from './pages/Authentication';
import { AuthProvider } from './contexts/AuthContext';
import VideoMeetComponent from './pages/VideoMeet';
import HomeComponent from './pages/home.jsx';
import History from './pages/history.jsx';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <AuthProvider>
      <Navbar/>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/auth' element={<Authentication/>} />
        <Route path='/home' element={<HomeComponent/>} />   
        <Route path='/history' element={<History/>} />   
        <Route path='/:url' element={<VideoMeetComponent/>} />  
          
      </Routes>
      <Footer/>
    </AuthProvider>
  </BrowserRouter>
);


