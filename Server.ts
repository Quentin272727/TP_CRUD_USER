import express, { Request, Response } from "express";
import { pool } from "./pool";

const app = express();
const PORT = 4000;

app.use(express.json());

// ROUTE D'ACCUEIL
app.get("/", (req: Request, res: Response) => {
  res.send("API CRUD MySQL opérationnelle !");
});

// CREATE (POST)
app.post("/users", async (req: Request, res: Response) => {
  const { username, firstname, lastname, birthday, age } = req.body;

  if (!username) {
    return res.status(400).json({ success: false, message: "username requis" });
  }

  try {
    const [result]: any = await pool.query(
      "INSERT INTO users (username, firstname, lastname, birthday, age) VALUES (?, ?, ?, ?, ?)",
      [username, firstname, lastname, birthday, age]
    );

    res.json({
      success: true,
      message: "Utilisateur créé",
      id: result.insertId
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});

// READ ALL (GET)
app.get("/users", async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query("SELECT * FROM users");
    res.json({ success: true, users: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});

// READ ONE (GET)
app.get("/users/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  try {
    const [rows]: any = await pool.query("SELECT * FROM users WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "Utilisateur introuvable" });
    }

    res.json({ success: true, user: rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});

// UPDATE (PUT)
app.put("/users/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { username, firstname, lastname, birthday, age } = req.body;

  try {
    await pool.query(
      "UPDATE users SET username=?, firstname=?, lastname=?, birthday=?, age=? WHERE id=?",
      [username, firstname, lastname, birthday, age, id]
    );

    res.json({ success: true, message: "Utilisateur mis à jour" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});

// DELETE
app.delete("/users/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  try {
    await pool.query("DELETE FROM users WHERE id = ?", [id]);
    res.json({ success: true, message: "Utilisateur supprimé" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});

// LANCEMENT DU SERVEUR
app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
