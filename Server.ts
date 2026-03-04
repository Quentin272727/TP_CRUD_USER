import express from "express";
import userRoutes from "./Src/routes/users.route";

const app = express();
const PORT = 4000;

app.use(express.json());
app.use("/users",
  userRoutes);

// Page d'accueil simple pour GET /
app.get("/", (req, res) => {
  res.send("Connexion avec le serveur réussie ! le serveur est opérationnel.");
});

// Route simple pour GET /create-rule
app.get("/create-rule", (req, res) => {
  res.send("Page create-rule OK (route Express bien configurée).");
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
