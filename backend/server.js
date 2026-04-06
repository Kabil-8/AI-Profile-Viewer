require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./routes/jobRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/storage', express.static('storage'));
app.use('/api', routes);

app.listen(5000, () => console.log("Server running on port 5000"));
