const mongoose = require('mongoose');
mongoose.connect('YOUR_MONGO_URI')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log('MongoDB Error:', err));
