import express from "express";
import { createNote, getNotes, updateNote,deleteNote,getNoteById } from "../controllers/notesControllers.js";

const router = express.Router();


router.get('/',getNotes);
router.get('/:id',getNoteById);
router.post('/',createNote);
router.put('/:id',updateNote);
router.delete('/:id',deleteNote);



export default router;