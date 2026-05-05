import React, { useState, useEffect } from 'react';
import '../styles/TagFilter.css';

const TagFilter = ({ tags, onSelectTag, selectedTag }) => {
  return (
    <div className="tag-filter">
      <h3>Tags</h3>
      <div className="tags-list">
        <button
          className={`tag-item ${!selectedTag ? 'active' : ''}`}
          onClick={() => onSelectTag(null)}
        >
          All Tags
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            className={`tag-item ${selectedTag === tag ? 'active' : ''}`}
            onClick={() => onSelectTag(tag)}
          >
            #{tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TagFilter;
