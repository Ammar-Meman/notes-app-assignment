const express = require('express');

const {createNotes} = require('../controllers/note.controller')

const router = express.Router();

router.get("/test",(req,res)=>{
  res.status(200).json({
    msg:"Test NotesRouter Working"
  })
})

router.post("/",createNotes);

module.exports = router
