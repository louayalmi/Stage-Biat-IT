const express = require('express');
const router = express.Router();
const { Agence, AgenceCreation } = require('../models/agence.model');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  const agenceData = new AgenceCreation(req.body);
  const agence = new Agence(agenceData);
  await agence.save();
  res.status(201).json(agence);
});

router.get('/', auth, async (req, res) => {
  const agences = await Agence.find();
  res.json(agences);
});

module.exports = router;