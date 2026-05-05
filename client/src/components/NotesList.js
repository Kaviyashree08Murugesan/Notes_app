import React, { useState, useEffect } from 'react';
import { notesAPI } from '../services/api';
import '../styles/NotesList.css';

const NotesList = ({ notes, onSelectNote, onDeleteNote, onRefresh, selectedCategory, selectedTag }) => {
  const [filteredNotes, setFilteredNotes] = useState(notes);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let filtered = notes;

    if (searchTerm) {
      filtered = filtered.filter(
        (note) =>
          note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          note.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredNotes(filtered);
  }, [notes, searchTerm]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await notesAPI.delete(id);
        onDeleteNote(id);
        onRefresh();
      } catch (error) {
        alert('Error deleting note');
      }
    }
  };

  return (
    <div className="notes-list-container">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="notes-grid">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note) => (
            <div key={note._id} className="note-card" style={{ backgroundColor: note.color }}>
              <div className="note-card-header">
                <h3 onClick={() => onSelectNote(note)}>{note.title}</h3>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(note._id)}
                  title="Delete note"
                >
                  ✕
                </button>
              </div>
              <p className="note-content" onClick={() => onSelectNote(note)}>
                {note.content.substring(0, 100)}
                {note.content.length > 100 ? '...' : ''}
              </p>
              {note.category && (
                <span className="category-badge">{note.category.name}</span>
              )}
              {note.tags.length > 0 && (
                <div className="tags-container">
                  {note.tags.map((tag) => (
                    <span key={tag} className="tag-badge">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
              <small className="note-date">
                {new Date(note.createdAt).toLocaleDateString()}
              </small>
            </div>
          ))
        ) : (
          <p className="no-notes">No notes found. Create one to get started!</p>
        )}
      </div>
    </div>
  );
};

export default NotesList;
