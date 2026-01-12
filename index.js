const express = require('express');
const { connect } = require('./database');
const router = require('./src/router');

async function main() {
  const app = express();

  await connect();

  app.use(express.json());
  app.use(router);

  app.listen(3000, (err) => {
    if (err) console.log(err);

    console.log(` App running on http://localhost:${3000} `);
  });
}

main();