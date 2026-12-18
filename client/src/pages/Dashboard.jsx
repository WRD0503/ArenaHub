import React, { createContext, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
export default function Dashboard() {
 const { user } = useAuth(); const [items, setItems] = useState([]); const [error, setError] = useState('');
 async function load() { try { const d = await api('/tournaments'); setItems(d.tournaments.filter(t => t.createdBy?._id === user.id || t.createdBy === user.id)); } catch(e) { setError(e.message); } }
 useEffect(() => { load(); }, []);
 async function remove(id) { if (!window.confirm('Delete this tournament?')) return; try { await api(`/tournaments/${id}`, { method: 'DELETE' }); load(); } catch(e) { setError(e.message); } }
 return <section className="section dashboard"><div className="section-heading"><div><div className="eyebrow">YOUR CONTROL CENTER</div><h2>Welcome, {user.name}</h2><p>Manage the tournaments you've created.</p></div><Link className="button button-primary" to="/tournaments/new">＋ Create tournament</Link></div>{error && <p className="error">{error}</p>}<div className="dashboard-stats"><div><span>YOUR EVENTS</span><strong>{items.length}</strong></div><div><span>ACCOUNT ROLE</span><strong>{user.role}</strong></div></div><h3 className="subheading">Your tournaments</h3>{items.length ? <div className="tournament-grid">{items.map(t => <article className="tournament-card" key={t._id}><div className="card-top"><span className="game-tag">{t.game}</span><span className="status">{t.status}</span></div><h3>{t.name}</h3><div className="card-meta"><span>{new Date(t.startDate).toLocaleDateString()}</span><span>{t.maxTeams} teams</span></div><div className="manage-actions"><Link to={`/tournaments/${t._id}/edit`}>Edit</Link><button onClick={() => remove(t._id)}>Delete</button></div></article>)}</div> : <div className="empty"><h3>Your arena is waiting.</h3><p>You haven't created a tournament yet.</p><Link className="text-link" to="/tournaments/new">Create your first tournament →</Link></div>}</section>;
}
