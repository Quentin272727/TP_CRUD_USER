"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const users_route_1 = __importDefault(require("./Src/routes/users.route"));
const app = (0, express_1.default)();
const PORT = 4000;
app.use(express_1.default.json());
app.use("/users", users_route_1.default);
// Page d'accueil simple pour GET /
app.get("/", (req, res) => {
    res.send("API utilisateur en ligne. Routes disponibles : GET /users, POST /users, etc.");
});
// Route simple pour GET /create-rule
app.get("/create-rule", (req, res) => {
    res.send("Page create-rule OK (route Express bien configurée).");
});
app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
