"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getAllUsers = exports.createUser = void 0;
const pool_1 = require("../pool");
const users_services_1 = require("../services/users.services");
const createUser = async (req, res) => {
    const { username, email, password } = req.body;
    // (Tes validations ici)
    const result = await (0, users_services_1.register)({ username, email, password });
    if (!result.success) {
        return res.status(400).json(result);
    }
    return res.status(201).json(result);
};
exports.createUser = createUser;
/** READ ALL */
const getAllUsers = async (req, res) => {
    try {
        const [rows] = await pool_1.pool.query("SELECT * FROM users");
        res.status(200).json({ success: true, users: rows });
    }
    catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur" });
    }
};
exports.getAllUsers = getAllUsers;
/** READ ONE */
const getUserById = async (req, res) => {
    const id = Number(req.params.id);
    try {
        const [rows] = await pool_1.pool.query("SELECT * FROM users WHERE id = ?", [id]);
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: "Utilisateur introuvable" });
        }
        res.json({ success: true, user: rows[0] });
    }
    catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur" });
    }
};
exports.getUserById = getUserById;
/** UPDATE */
const updateUser = async (req, res) => {
    const id = Number(req.params.id);
    const { username, firstname, lastname, birthday, age } = req.body;
    try {
        await pool_1.pool.query("UPDATE users SET username=?, firstname=?, lastname=?, birthday=?, age=? WHERE id=?", [username, firstname, lastname, birthday, age, id]);
        res.json({ success: true, message: "Utilisateur mis à jour" });
    }
    catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur" });
    }
};
exports.updateUser = updateUser;
/** DELETE */
const deleteUser = async (req, res) => {
    const id = Number(req.params.id);
    try {
        await pool_1.pool.query("DELETE FROM users WHERE id = ?", [id]);
        res.json({ success: true, message: "Utilisateur supprimé" });
    }
    catch (err) {
        res.status(500).json({ success: false, message: "Erreur serveur" });
    }
};
exports.deleteUser = deleteUser;
