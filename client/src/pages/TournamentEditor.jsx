import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import TournamentForm from '../components/TournamentForm';
export default function TournamentEditor({ edit = false }) {
 const { id } = useParams(); const navigate = useNavigate(); const [item, setItem] = useState(null); const [error, setError] = useState('');
 useEffect(() => { if (edit) api(`/tournaments/${id}`).then(d => setItem(d.tournament)).catch(e => setError(e.message)); }, [id, edit]);
 async function save(values) { await api(edit ? `/tournaments/${id}` : '/tournaments', { method: edit ? 'PUT' : 'POST', body: JSON.stringify(values) }); navigate('/dashboard'); }
 if (edit && !item && !error) return <section className="section">Loading tournament...</section>;
 return <section className="section editor"><div className="eyebrow">TOURNAMENT MANAGEMENT</div><h2>{edit ? 'Edit tournament' : 'Create a tournament'}</h2><p>Set up the details for your next competition.</p>{error ? <p className="error">{error}</p> : <TournamentForm onSubmit={save} initialValues={item || undefined} submitLabel={edit ? 'Save changes' : 'Create tournament'}/>}</section>;
}
