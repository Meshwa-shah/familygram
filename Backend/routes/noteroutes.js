import express from "express";
import {fetchname, addnote, addreaction, removereaction, deletenote, changeseen, fetchnotes } from "../controllers/notes.js";

const notesrouter = express.Router();

notesrouter.post('/add', addnote);
notesrouter.post('/addreact', addreaction);
notesrouter.post('/remove', removereaction);
notesrouter.post('/delete', deletenote);
notesrouter.post('/changeseen', changeseen);
notesrouter.get('/fetch', fetchnotes);
notesrouter.post('/name', fetchname);

export default notesrouter

