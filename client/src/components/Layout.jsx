import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Layout() {
  const { user, logout } = useAuth();
  return <div className="app-shell"><header className="topbar"><Link className="brand" to="/"><span className="brand-mark">A</span> ARENA<span>HUB</span></Link><nav><NavLink to="/">Explore</NavLink>{user && <NavLink to="/dashboard">Dashboard</NavLink>}</nav><div className="nav-actions">{user ? <><span className="welcome">{user.name}</span><button className="button button-quiet" onClick={logout}>Sign out</button></> : <><Link className="button button-quiet" to="/login">Log in</Link><Link className="button button-primary" to="/register">Get started</Link></>}</div></header><main><Outlet /></main><footer>ARENAHUB <span>Built for the competitive community.</span></footer></div>;
}
