const Note = require('../models/noteModel');
const { success, error, notFound } = require('../utils/responseHelper');

const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        if (!title) {
            return error(res, 'Title is required', 400);
        }
        const newNote = new Note({
            title,
            content,
            user: req.user.id
        });
        await newNote.save();
        const populatedNote = await newNote.populate('user', 'name');
        return success(res, populatedNote, 'Note created successfully', 201);
    } catch (err) {
        return error(res, err.message);
    }
    
};

const updateNote = async(req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        const note = await Note.findById(id);
        if (!note) {
            return notFound(res, 'no note is found');
        }
        note.title = title;
        note.content = content;
        await note.save();
        return success(res, note, 'Note updated successfully');
    } catch (err) {
        return error(res, err.message);
   }
}

const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user.id, isDeleted: false })
        .populate('user', 'name') 
        .sort({ timestamp: -1 });
        return success(res, notes, 'Notes retrieved successfully');
    } catch (err) {
        return error(res, err.message);
    }
}

const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;
        const note = await Note.findById(id);
        if (!note) {
            return notFound(res, 'No note found');
        }
        await note.remove();
        return success(res, null, 'Note deleted successfully');
    } catch (err) {
        return error(res, err.message);
    }
}



module.exports = { createNote, updateNote, getNotes, deleteNote };