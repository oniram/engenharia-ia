const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (_req, res) => {
  res.type('text').send('catalog-api ok\n');
});

app.listen(port, () => console.log(`catalog-api na porta ${port}`));
