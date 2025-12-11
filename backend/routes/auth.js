const express = require('express');
    const router = express.Router();
    const authController = require('../controllers/authController');
    const { validateAdminLogin } = require('../middleware/validation');

    router.post('/login', validateAdminLogin, authController.login);
    router.post('/register', validateAdminLogin, authController.register); 
    router.post('/forgot-password', authController.forgotPassword);

    module.exports = router;