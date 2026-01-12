/* eslint-disable no-undef */
import express from "express";
import cors from "cors";
import morgan from "morgan";
import pool from "./database.js";

const app = express();
const port = process.env.PORT || 4000;

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
    res.json({
        text: "hello"
    })
});

//creating new note
app.post('/api/newNote', async (req, res) => {
    try {
        const { title, date, text = '' } = req.body;

        //if they don't send title and date
        if (!title?.trim() || !date) {
            return res.status(400).json({ message: "title and date can't be null fam" });
        }

        const result = await pool.query(
            `INSERT INTO notes (title,date,text)
             VALUES ($1 , $2 , $3)
             RETURNING id,title,date,text`,
            [title, date, text]
        );

        res
            .status(201)
            .json({
                message: "you're good to go",
                note: result.rows[0]
            });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Database insert failed" });
    }
});

//Get the notes
app.get('/api/notes', async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id,title,date,text FROM notes`
        );

        res
            .status(200)
            .json({
                message: "voila",
                notes: result.rows
            })
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to get the notes" })
    }
})

//update a specific note
app.patch('/api/updateNote/:id', async (req, res) => {
    const { id } = req.params;
    const { text } = req.body;

    try {
        if (typeof text !== "string") {
            return res.status(400).json({ message: "text must be a string" });
        }

        const result = await pool.query(
            `UPDATE notes 
             SET text = $1 
             WHERE id = $2 
             RETURNING id, title, date, text`,
            [text, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Note not found' });
        }

        res
            .status(200)
            .json({
                message: "updated the text successfully",
                note: result.rows[0]
            })
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "failed to update note" });
    }
});

//deleting a specific note
app.delete('/api/delete/:id', async (req, res) => {
    const { id } = req.params;
    try {
        console.log('will do something');
        const result = await pool.query(
            `DELETE FROM notes
             WHERE id=$1`,
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({ message: 'successfully deleted the note' })
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'failed to delete the note' })
    }
})

app.listen(port, () => {
    console.log(`server is listening on ${port}`);
});
