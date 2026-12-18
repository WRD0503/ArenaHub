import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import TournamentEditor from './pages/TournamentEditor';
import './styles.css';
function Protected({ children }) { const { user, loading } = useAuth(); if (loading) return <div className="section">Loading...</div>; return user ? children : <Auth mode="login"/>; }
function App() { return <BrowserRouter><AuthProvider><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="login" element={<Auth mode="login"/>}/><Route path="register" element={<Auth mode="register"/>}/><Route path="dashboard" element={<Protected><Dashboard/></Protected>}/><Route path="tournaments/new" element={<Protected><TournamentEditor/></Protected>}/><Route path="tournaments/:id/edit" element={<Protected><TournamentEditor edit/></Protected>}/><Route path="*" element={<div className="section"><h2>Page not found</h2></div>}/></Route></Routes></AuthProvider></BrowserRouter>; }
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
