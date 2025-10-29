const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const env = require('dotenv').config();
const path = require('path');
const app = express();
const port = process.env.PORT || 5000;

const Authrouters = require('./Routes/authRoutes');
const Newsroutes = require('./Routes/NewsRoutes');

app.use(cors({
  origin: 'http://localhost:5173',  
  credentials: true,                
}));

app.use(express.json());
app.use(cookieParser());
app.use('/api/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/api/auth', Authrouters);
app.use('/api/news', Newsroutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.log("MongoDB connection error:", err));

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
