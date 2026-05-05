# Notes App

A full-stack notes application built with React, Node.js/Express, and MongoDB.

## Features

✅ **Create Notes** - Add new notes with title and content
✅ **Edit Notes** - Update existing notes
✅ **Delete Notes** - Remove notes permanently
✅ **Categories** - Organize notes by categories
✅ **Tags** - Add multiple tags to notes for better organization
✅ **Search** - Search through notes by title and content
✅ **Color-coded Notes** - Assign different colors to notes
✅ **Pin Notes** - Pin important notes to the top
✅ **Responsive Design** - Works on different screen sizes

## Project Structure

```
notes_app/
├── server/                 # Backend (Node.js/Express)
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── models/
│   │   ├── Note.js        # Note model
│   │   └── Category.js    # Category model
│   ├── controllers/
│   │   ├── noteController.js
│   │   └── categoryController.js
│   ├── routes/
│   │   ├── noteRoutes.js
│   │   └── categoryRoutes.js
│   ├── server.js          # Express server
│   ├── package.json
│   └── .env
│
└── client/                 # Frontend (React)
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── NotesList.js
    │   │   ├── NoteForm.js
    │   │   ├── NoteDetail.js
    │   │   ├── CategoryManager.js
    │   │   └── TagFilter.js
    │   ├── pages/
    │   │   └── Home.js
    │   ├── services/
    │   │   └── api.js
    │   ├── styles/
    │   │   ├── App.css
    │   │   ├── NotesList.css
    │   │   ├── NoteForm.css
    │   │   ├── NoteDetail.css
    │   │   ├── CategoryManager.css
    │   │   ├── TagFilter.css
    │   │   └── Home.css
    ├── App.js
    ├── index.js
    ├── index.css
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update `.env` file with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/notes_app
   PORT=5000
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm start
   # or for development with auto-reload:
   npm run dev
   ```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The React app will open at `http://localhost:3000`

## API Endpoints

### Notes Endpoints
- `GET /api/notes` - Get all notes
- `GET /api/notes/:id` - Get a specific note
- `GET /api/notes/category/:categoryId` - Get notes by category
- `GET /api/notes/tag/:tag` - Get notes by tag
- `GET /api/notes/tags/all` - Get all available tags
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note

### Categories Endpoints
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get a specific category
- `POST /api/categories` - Create a new category
- `PUT /api/categories/:id` - Update a category
- `DELETE /api/categories/:id` - Delete a category

## Usage

1. **Create a Note**: Click "New Note" in the sidebar, fill in the title, content, and optional details
2. **Edit a Note**: Click on a note to view it, then click the "Edit" button
3. **Delete a Note**: Click the "✕" button on any note card
4. **Add Category**: Click "+ Add Category" in the sidebar
5. **Filter by Category/Tag**: Click on a category or tag to filter notes

## Technologies Used

- **Frontend**: React 18, Axios, CSS3
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Tools**: npm, nodemon

## Future Enhancements

- User authentication & authorization
- Note sharing
- Rich text editor
- Collaborative editing
- Cloud sync
- Mobile app

## License

MIT
