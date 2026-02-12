import express, { Request, Response } from "express";
import { pool } from "./pool";



const app = express();
const PORT = 4000;

app.use(express.json());

let users = [];
let idCounter = 1;


// GET user depuis MySQL
app.get("/users/:id", async (req, res) => {
    const id = Number(req.params.id);
    try {
        const [rows] = await pool.query("SELECT id, email, name FROM users WHERE id = ?", [id]);
        if (Array.isArray(rows) && rows.length === 0) {
            return res.status(404).json({ success: false, message: "Utilisateur non trouvé" });
        }
        res.json({ success: true, user: rows[0] });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Erreur serveur" });
    }
});
// POST user en mémoire
app.post("/users", (req, res) => {
    const { name } = req.body;
    if (!name) {
        return res.status(400).json({ success: false, message: "un nom est requis" });
    }
    const newUser = { id: idCounter++, username: name };
    users.push(newUser);
    res.json({ success: true, user: newUser });
});
// DELETE user en mémoire
app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const before = users.length;
    users = users.filter(u => u.id !== id);
    if (users.length === before) {
        return res.status(404).json({ success: false, message: "utilisateur non trouvé" });
    }
    res.json({ success: true, message: "User deleted" });
});
app.listen(PORT, () => {
    console.log(`Listening on localhost:${PORT}`);
});
let text = '';
text = null;
const nbr = 0;
const smbl = Symbol('');
const bool = true;
const obj = {};
const tblString = ['xxx', 'yyy'];
const nul = null;
const undfined = undefined;
const test = (a = 0, b) => {
    return a + b;
};
const user = {
    username: 'Quentin',
    fistname: 'Quentin',
    lastname: 'Mateus',
    birthday: new Date(),
    age: 19,
    id: ''
};
let roles = ['admin', 'vip', 'member'];
