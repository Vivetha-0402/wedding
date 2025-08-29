require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/vendors', require('./routes/vendors'));
app.use('/api/auth', require('./routes/auth'));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://viveaarthi04_db_user:<db_password>@cluster0.sn9errr.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

connectDB(MONGO_URI);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});