// Luo tiedosto server.js:
const express = require("express");
const { db, initDatabase } = require("./database");

const app = express();

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

app.use(express.json());

// - Kutsua initDatabase() palvelimen käynnistyessä
initDatabase();
// Toteuta seuraavat endpointit:

// GET /plants
// - Hae kaikki kasvit tietokannasta
// - Palauta JSON-lista
// - Vinkki: db.all('SELECT * FROM plants', [], (err, rows) => { ... })
app.get("/plants", (req, res) => {
  db.all("SELECT * FROM plants", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});
// GET /plants/:id
// - Hae yksi kasvi ID:n perusteella
// - Palauta 404 jos ei löydy
// - Vinkki: db.get('SELECT * FROM plants WHERE id = ?', [id], (err, row) => { ... })
app.get("/plants/:id", (req, res) => {
  const { id } = req.params;

  db.get("SELECT * FROM plants WHERE id = ?", [id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: "Kasvia ei löytynyt" });
    }
    res.json(row);
  });
});
// Muista:
// - Käynnistää palvelin portissa 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Kasviskirjasto API käynnissä: http://localhost:${PORT}`);
});
