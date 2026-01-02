const express = require("express");
const bodyParser = require("body-parser");
const { buildDeck } = require("./services/deck-service/deckBuilder");

const app = express();
const PORT = 3000;

/* ================= MIDDLEWARE ================= */

// 🔹 JSON body
app.use(bodyParser.json());

// 🔹 Frontend (HTML, CSS, JS, IMAGES)
app.use(express.static("public")); // 👈 KART GÖRSELLERİ BURADAN SERVE EDİLİR

// 🔹 CORS (şimdilik açık)
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    next();
});

/* ================= ROUTES ================= */

// 🎯 DESTEK ÖNERİ ENDPOINT
app.post("/build-deck", (req, res) => {
    const startCard = req.body.startCard || null;

    const deckResult = buildDeck(startCard);

    res.json(deckResult);
});

/* ================= START SERVER ================= */

app.listen(PORT, () => {
    console.log(`🚀 Server çalışıyor: http://localhost:${PORT}`);
});