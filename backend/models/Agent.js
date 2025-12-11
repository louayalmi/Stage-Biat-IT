const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  cin: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  agenceId: { type: Number, required: true },
  classification: { type: String, enum: ['int', 'ext'], required: true }
});

const Agent = mongoose.model('Agent', agentSchema);

module.exports = Agent;

const agentCreationSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  cin: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  agenceId: { type: Number, required: true },
  classification: { type: String, enum: ['int', 'ext'], required: true }
});

const AgentCreation = mongoose.model('AgentCreation', agentCreationSchema);

module.exports = { Agent, AgentCreation };