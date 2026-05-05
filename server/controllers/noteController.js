const Note = require('../models/Note');

// Get all notes
exports.getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find()
      .populate('category')
      .sort({ isPinned: -1, createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get notes by category
exports.getNotesByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const notes = await Note.find({ category: categoryId })
      .populate('category')
      .sort({ isPinned: -1, createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get notes by tag
exports.getNotesByTag = async (req, res) => {
  try {
    const { tag } = req.params;
    const notes = await Note.find({ tags: tag })
      .populate('category')
      .sort({ isPinned: -1, createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single note
exports.getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id).populate('category');
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create note
exports.createNote = async (req, res) => {
  const note = new Note({
    title: req.body.title,
    content: req.body.content,
    category: req.body.category,
    tags: req.body.tags || [],
    color: req.body.color,
  });

  try {
    const newNote = await note.save();
    const populatedNote = await newNote.populate('category');
    res.status(201).json(populatedNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update note
exports.updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (req.body.title) note.title = req.body.title;
    if (req.body.content) note.content = req.body.content;
    if (req.body.category) note.category = req.body.category;
    if (req.body.tags) note.tags = req.body.tags;
    if (req.body.color) note.color = req.body.color;
    if (req.body.isPinned !== undefined) note.isPinned = req.body.isPinned;

    const updatedNote = await note.save();
    const populatedNote = await updatedNote.populate('category');
    res.json(populatedNote);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete note
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all tags
exports.getAllTags = async (req, res) => {
  try {
    const tags = await Note.distinct('tags');
    res.json(tags);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
