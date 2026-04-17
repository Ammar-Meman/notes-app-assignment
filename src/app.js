const express = require('express');
const cors = require('cors');
const noteRoutes = require('./routes/note.routes')

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/notes',noteRoutes)

app.use((req,res)=>{
  res.status(404).json({
    success: false,
    msg : "Route not found",
    data: null
  });
})

module.exports = app;