const mongoose = require('mongoose');
const Agence = require('./models/Agence');
require('./db');  // Connects to DB

const agences = [
  { nom: 'Agence A', adresse: '123 Street', email: 'a@example.com', fax: '123-456', telephone: '555-1234' },
  // Add more static agences here as needed
];

Agence.insertMany(agences)
  .then(() => {
    console.log('Agences seeded');
    process.exit();
  })
  .catch(err => console.error(err));