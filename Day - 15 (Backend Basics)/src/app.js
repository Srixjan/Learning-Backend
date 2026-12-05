const express = require("express");
const app = express();
const port = process.env.PORT;

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Express server is running",
        port
    })
})

const notes = [
    {id: 1, note: "This is note 1"},
    {id: 2, note: "This is note 2"}
]

app.post('/api/notes', (req, res) => {
    const {note} = req.body;

    const newNote = {
        id: notes.length > 0 ? notes[notes.length - 1].id + 1 : 1,
        note: note.trim()
    }

    notes.push(newNote);

    res.status(201).json({
        success: true,
        notes
    })
})

app.get('/api/notes/find/:id', (req, res) => {
    const noteId = parseInt(req.params.id);
    const foundNote = notes.find(item => item.id === noteId);
    if(!noteId) {
        return res.status(404).json({
            error: "Note not found!"
        })
    }

    res.status(200).json({
        foundNote
    })
})

app.get('/api/notes', (req, res) => {
    res.status(200).json(notes);
})

module.exports = app;