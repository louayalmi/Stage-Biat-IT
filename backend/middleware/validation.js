const { body, validationResult } = require('express-validator');

const validateAdminLogin = [
  body('email').isEmail().withMessage('Must be a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];

const validateAgentCreation = [
  body('nom').notEmpty().withMessage('Name is required'),
  body('prenom').notEmpty().withMessage('First name is required'),
  body('cin').notEmpty().withMessage('CIN is required').isLength({ min: 8 }).withMessage('CIN must be at least 8 characters'),
  body('email').isEmail().withMessage('Must be a valid email'),
  body('agenceId').isInt().withMessage('Agence ID must be an integer'),
  body('classification').isIn(['int', 'ext']).withMessage('Classification must be "int" or "ext"'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  }
];

module.exports = { validateAdminLogin, validateAgentCreation };