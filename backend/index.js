const express = require('express');
const cors= require('cors');
const dotenv = require('dotenv');
const {sequelize} = require('./models');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const taskRoutes = require('./routes/taskRoutes');
app.use('/api/tasks', taskRoutes);
app.get('/', (req,res) => {
    res.send('Task Manager Backend is running');
});

app.listen(PORT, async() => {
    console.log(`Server is running on port ${PORT}`);
    await sequelize.authenticate();
    console.log('Database connected');
});