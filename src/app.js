// server create and config
const express = require("express");
const app = express();
const noteModel = require("./models/notes.model");
app.use(express.json());

// POST Notes
// create notes
app.post("/notes", async (req, res) => {
  const { title, description, age } = req.body;
  const note = await noteModel.create({
    title,
    description,
    age,
  });
  res.status(201).json({
    message: "Note created successfully",
    note,
  });
});

// GET Notes
// fetch notes from DB
app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
//   find method always return value in array of obj
  res.status(200).json({
    message:"Notes fetched successfully",notes
  })
});

module.exports = app;
