const { Agent } = require('../models/Agent');

exports.createAgent = async (req, res) => {
  const agent = new Agent(req.body);
  await agent.save();
  res.status(201).json(agent);
};

exports.updateAgent = async (req, res) => {
  const agent = await Agent.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!agent) return res.status(404).json({ error: 'Agent not found' });
  res.json(agent);
};

exports.deleteAgent = async (req, res) => {
  const agent = await Agent.findByIdAndDelete(req.params.id);
  if (!agent) return res.status(404).json({ error: 'Agent not found' });
  res.json({ message: 'Agent deleted' });
};

exports.getAgents = async (req, res) => {
  const agents = await Agent.find();
  res.json(agents);
};