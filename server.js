// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://rafielidrissi_db_user:Rafi2506@widgetcluster.918yozi.mongodb.net/?appName=WidgetCluster';

// Mongoose-model (lichtgewicht – hoef je niet uit te besteden)
const userSchema = new mongoose.Schema({
  email:        { type: String, unique: true, lowercase: true },
  customerId:   { type: String, unique: true },
  role:         { type: String, default: 'client' },
  hash:         String
});
userSchema.methods.setPassword = async function (pw) {
  this.hash = await bcrypt.hash(pw, 12);
};
const User = mongoose.model('User', userSchema);

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // ons dashboard

// API-endpoint
app.post('/api/users', async (req, res) => {
  try {
    const { email, password, customerId } = req.body;
    if (!email || !password || !customerId) return res.status(400).json({ error: 'Alle velden verplicht' });

    let user = await User.findOne({ email });
    if (user) return res.status(409).json({ error: 'E-mail bestaat al' });

    user = new User({ email, customerId, role: 'client' });
    await user.setPassword(password);
    await user.save();
    res.json({ message: 'Gebruiker aangemaakt', email, customerId });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Serverfout' });
  }
});

// Start
(async () => {
  await mongoose.connect(MONGODB_URI);
  console.log('DB connected');
  app.listen(PORT, () => console.log(`Dashboard draait op http://localhost:${PORT}`));
})();
