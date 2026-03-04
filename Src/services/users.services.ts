import { pool } from "../pool";
import bcrypt from "bcrypt";

export const register = async (userToCreate: {
    username: string;
    email: string;
    password: string;
}) => {
    const { username, email, password } = userToCreate;

    // 1. Vérifier si l'utilisateur existe déjà
    const [existingUser]: any = await pool.query(
        "SELECT * FROM users WHERE email = ? OR username = ?",
        [email, username]
    );

    if (existingUser.length > 0) {
        return {
            success: false,
            message: "Un utilisateur avec cet email ou ce nom existe déjà."
        };
    }

    // 2. Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Créer l'utilisateur
    const [result]: any = await pool.query(
        "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
        [username, email, hashedPassword]
    );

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
