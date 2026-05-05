const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');

// Get all notes
router.get('/', noteController.getAllNotes);

// Get all tags
router.get('/tags/all', noteController.getAllTags);

// Get notes by category
router.get('/category/:categoryId', noteController.getNotesByCategory);

// Get notes by tag
router.get('/tag/:tag', noteController.getNotesByTag);

// Get single note
router.get('/:id', noteController.getNoteById);

// Create note
router.post('/', noteController.createNote);

// Update note
router.put('/:id', noteController.updateNote);

// Delete note
router.delete('/:id', noteController.deleteNote);

module.exports = router;
