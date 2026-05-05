import React from 'react';
import '../styles/NoteDetail.css';

const NoteDetail = ({ note, onClose, onEdit }) => {
  if (!note) {
    return <div className="no-note-selected">Select a note to view details</div>;
  }

  return (
    <div className="note-detail">
      <div className="detail-header">
        <h2>{note.title}</h2>
        <div className="detail-actions">
          <button onClick={() => onEdit(note)} className="btn-edit">
            ✎ Edit
          </button>
          <button onClick={onClose} className="btn-close">
            ✕
          </button>
        </div>
      </div>

      <div className="detail-meta">
        {note.category && (
          <span className="category-badge">{note.category.name}</span>
        )}
        <small>{new Date(note.createdAt).toLocaleString()}</small>
      </div>

      <div className="detail-content">{note.content}</div>

      {note.tags.length > 0 && (
        <div className="detail-tags">
          {note.tags.map((tag) => (
            <span key={tag} className="tag-badge">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default NoteDetail;
