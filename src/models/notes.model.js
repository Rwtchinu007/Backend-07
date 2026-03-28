const mongoose = require("mongoose");
// the format in which data is stored in database is called schema.

const noteSchema = new mongoose.Schema({
  title: String,
  description: String,
});

const noteModel = mongoose.model("notes", noteSchema);
// notes is the name of collection used to store notes
// model is created which will use noteSchema format to store data in DB.
// we need model to perform CRUD operations.

module.exports = noteModel;
