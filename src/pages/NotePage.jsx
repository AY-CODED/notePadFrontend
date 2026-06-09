import React, { useEffect, useState } from 'react';

const NotePage = () => {
    const [notes, setNotes] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchNotes = async () => {
            const token = localStorage.getItem('token');
            
        if (!token) {
            setError('No token found. Please log in.');
            return;
        }

        try {
            const response = await fetch('/api/notes', {
                headers: {
                    'auth-token': token
                }
            });
            if (response.ok) {
                const data = await response.json();
                setNotes(data);
            } else {
                setError('Failed to fetch notes');
            }
        } catch (error) {
            setError('An error occurred while fetching notes');
        }
    };
    fetchNotes();
}, []);

    return (
        <div>
            <h2>Your Notes</h2>
            {error && <p>{error}</p>}
            <ul>
                {notes.map((note) => (
                    <li key={note._id}>
                        <h3>{note.title}</h3>
                        <p>{note.content}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default NotePage;