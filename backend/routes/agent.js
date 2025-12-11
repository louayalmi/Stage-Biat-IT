const express = require('express');
  const router = express.Router();
  const agentController = require('../controllers/agentController');
  const authMiddleware = require('../middleware/auth');
  const { validateAgentCreation } = require('../middleware/validation');

  router.post('/', [authMiddleware, validateAgentCreation], agentController.createAgent);
  router.put('/:id', authMiddleware, agentController.updateAgent);
  router.delete('/:id', authMiddleware, agentController.deleteAgent);
  router.get('/', authMiddleware, agentController.getAgents);

  module.exports = router;