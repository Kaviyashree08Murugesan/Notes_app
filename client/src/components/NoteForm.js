import React, { useState, useEffect } from 'react';
import { notesAPI, categoriesAPI } from '../services/api';
import '../styles/NoteForm.css';

const NoteForm = ({ note, categories, onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [color, setColor] = useState('#FFE082');
  const [loading, setLoading] = useState(false);

  const colors = ['#FFE082', '#F8BBD0', '#C5CAE9', '#80DEEA', '#A5D6A7', '#FFB74D'];

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setCategory(note.category ? note.category._id : '');
      setTags(note.tags.join(', '));
      setColor(note.color);
    }
  }, [note]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const noteData = {
      title,
      content,
      category: category || null,
      tags: tags
        .split(',')
        .map((tag) => tag.trim())
        .filter((tag) => tag),
      color,
    };

    try {
      if (note && note._id) {
        await notesAPI.update(note._id, noteData);
      } else {
        await notesAPI.create(noteData);
      }
      onSave();
      resetForm();
    } catch (error) {
      alert('Error saving note: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setCategory('');
    setTags('');
    setColor('#FFE082');
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>{note && note._id ? 'Edit Note' : 'Create New Note'}</h2>

      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="form-input"
      />

      <textarea
        placeholder="Note content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        className="form-textarea"
        rows="8"
      ></textarea>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="form-select"
      >
        <option value="">Select Category (Optional)</option>
        {categories.map((cat) => (
          <option key={cat._id} value={cat._id}>
            {cat.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Tags (comma separated, e.g. work, important)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="form-input"
      />

      <div className="color-picker">
        <label>Note Color:</label>
        <div className="color-options">
          {colors.map((col) => (
            <div
              key={col}
              className={`color-option ${color === col ? 'selected' : ''}`}
              style={{ backgroundColor: col }}
              onClick={() => setColor(col)}
            ></div>
          ))}
        </div>
      </div>

      <div className="form-buttons">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Saving...' : note && note._id ? 'Update Note' : 'Create Note'}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default NoteForm;
