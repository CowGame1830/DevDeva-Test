const express = require('express');
const router = express.Router();
const graphData = require('../data/graphData');

router.get('/', (req, res) => {
  res.json(graphData);
});

module.exports = router;
