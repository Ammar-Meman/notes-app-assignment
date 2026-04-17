const Note = require('../models/note.model');

const createNotes = async (req,res) => {
  try {

    res.status(200).json({
      success: true,
      message: "Controller connected Successfully",
      data: null,
    });
  }catch (err){

    res.status(500).json({
      success:false,
      message:err.message,
      data:null,
    });
  }
};

module.exports ={
  createNotes,
}
