import { Request, Response } from "express";
import { pool } from "../pool";
import bcrypt from "bcrypt";
// méthodes séparées des routes + gestions des erreurs
// CREATE
export const createUser = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body ?? {};

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "username, email et password sont requis",
      });
    }

    const [existingUser]: any = await pool.query(
      "SELECT * FROM users WHERE email = ? OR username = ?",
      [email, username]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Un utilisateur avec cet email ou ce nom existe déjà.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result]: any = await pool.query(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      [username, email, hashedPassword]
    );

    res.status(201).json({
      success: true,
      message: "Utilisateur créé avec succès.",
      user: {
        id: result.insertId,
        username,
        email,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

// READ ALL
export const getAllUsers = async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.query("SELECT * FROM users");
    res.status(200).json({ success: true, users: rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

// READ ONE
export const getUserById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id) || id <= 0) {
    return res.status(400).json({ success: false, message: "ID invalide" });
  }

  try {
    const [rows]: any = await pool.query("SELECT * FROM users WHERE id = ?", [id]);

    if (!Array.isArray(rows) || rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Utilisateur introuvable" });
    }

    res.json({ success: true, user: rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

// UPDATE
export const updateUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id) || id <= 0) {
    return res.status(400).json({ success: false, message: "ID invalide" });
  }

  const { username, firstname, lastname, birthday, age } = req.body ?? {};

  try {
    await pool.query(
      "UPDATE users SET username=?, firstname=?, lastname=?, birthday=?, age=? WHERE id=?",
      [username, firstname, lastname, birthday, age, id]
    );

    res.json({ success: true, message: "Utilisateur mis à jour" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};

// DELETE
export const deleteUser = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id) || id <= 0) {
    return res.status(400).json({ success: false, message: "ID invalide" });
  }

  try {
    await pool.query("DELETE FROM users WHERE id = ?", [id]);
    res.json({ success: true, message: "Utilisateur supprimé" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
};