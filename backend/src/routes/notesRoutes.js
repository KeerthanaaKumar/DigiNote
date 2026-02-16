import express from "express";
import {getAllNotes, getNoteById, createNotes, updateNote, deleteNote} from "../controllers/notesController.js"

const router = express.Router();

router.get("/", getAllNotes);
router.get("/:id", getNoteById);

router.put("/:id", updateNote);

router.post("/", createNotes);

router.delete("/:id", deleteNote);


export default router;