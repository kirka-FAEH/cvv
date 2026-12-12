const express = require('express');
const path = require('path');
const cv = require('./data.json'); // isiklikud andmed JSON-failist

const app = express();
const PORT = process.env.PORT || 3000; // Render annab pordi keskkonnamuutujaga

// EJS mallide seadistus
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Staatilised failid (CSS, JS, pildid) kaustast public
app.use(express.static(path.join(__dirname, 'public')));

// Avaleht: anname andmed EJS-malli
app.get('/', (req, res) => {
  res.render('index', { cv, aasta: new Date().getFullYear() });
});

app.listen(PORT, () => {
  console.log(`Server töötab: http://localhost:${PORT}`);
});
