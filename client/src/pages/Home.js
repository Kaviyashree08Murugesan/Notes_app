import React, { useState, useEffect } from 'react';
import NotesList from '../components/NotesList';
import NoteForm from '../components/NoteForm';
import NoteDetail from '../components/NoteDetail';
import CategoryManager from '../components/CategoryManager';
import TagFilter from '../components/TagFilter';
import { notesAPI, categoriesAPI } from '../services/api';
import '../styles/Home.css';

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [notesRes, categoriesRes, tagsRes] = await Promise.all([
        notesAPI.getAll(),
        categoriesAPI.getAll(),
        notesAPI.getAllTags(),
      ]);
      setNotes(notesRes.data);
      setCategories(categoriesRes.data);
      setTags(tagsRes.data);
    } catch (error) {
      alert('Error loading data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectNote = (note) => {
    setSelectedNote(note);
    setShowForm(false);
  };

  const handleDeleteNote = (id) => {
    setNotes(notes.filter((note) => note._id !== id));
    if (selectedNote && selectedNote._id === id) {
      setSelectedNote(null);
    }
  };

  const handleSaveNote = () => {
    setShowForm(false);
    setSelectedNote(null);
    loadData();
  };

  const handleEditNote = (note) => {
    setSelectedNote(note);
    setShowForm(true);
  };

  const handleCategoryRefresh = () => {
    loadData();
  };

  const filteredNotes = notes.filter((note) => {
    if (selectedCategory && note.category && note.category._id !== selectedCategory) {
      return false;
    }
    if (selectedTag && !note.tags.includes(selectedTag)) {
      return false;
    }
    return true;
  });

  if (loading) {
    return <div className="loading">Loading notes...</div>;
  }

  return (
    <div className="home">
      <header className="app-header">
        <h1>📝 Notes App</h1>
      </header>

      <div className="app-container">
        <aside className="sidebar">
          <button
            onClick={() => {
              setShowForm(true);
              setSelectedNote(null);
            }}
            className="btn-new-note"
          >
            + New Note
          </button>

          <CategoryManager categories={categories} onRefresh={handleCategoryRefresh} />

          <TagFilter
            tags={tags}
            onSelectTag={setSelectedTag}
            selectedTag={selectedTag}
          />
        </aside>

        <main className="main-content">
          {showForm ? (
            <NoteForm
              note={selectedNote}
              categories={categories}
              onSave={handleSaveNote}
              onCancel={() => {
                setShowForm(false);
                setSelectedNote(null);
              }}
            />
          ) : selectedNote ? (
            <NoteDetail
              note={selectedNote}
              onClose={() => setSelectedNote(null)}
              onEdit={handleEditNote}
            />
          ) : (
            <NotesList
              notes={filteredNotes}
              onSelectNote={handleSelectNote}
              onDeleteNote={handleDeleteNote}
              onRefresh={loadData}
              selectedCategory={selectedCategory}
              selectedTag={selectedTag}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default Home;
