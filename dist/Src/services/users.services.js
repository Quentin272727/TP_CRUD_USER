"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const pool_1 = require("../pool");
const bcrypt_1 = __importDefault(require("bcrypt"));
const register = async (userToCreate) => {
    const { username, email, password } = userToCreate;
    // 1. Vérifier si l'utilisateur existe déjà
    const [existingUser] = await pool_1.pool.query("SELECT * FROM users WHERE email = ? OR username = ?", [email, username]);
    if (existingUser.length > 0) {
        return {
            success: false,
            message: "Un utilisateur avec cet email ou ce nom existe déjà."
        };
    }
    // 2. Hasher le mot de passe
    const hashedPassword = await bcrypt_1.default.hash(password, 10);
    // 3. Créer l'utilisateur
    const [result] = await pool_1.pool.query("INSERT INTO users (username, email, password) VALUES (?, ?, ?)", [username, email, hashedPassword]);
    // 4. Retourner l'utilisateur créé
    return {
        success: true,
        message: "Utilisateur créé avec succès.",
        user: {
            id: result.insertId,
            username,
            email
        }
    };
};
exports.register = register;
