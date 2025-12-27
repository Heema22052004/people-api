const express = require('express');
const router = express.Router();
const Person = require('../models/Person');
router.get("/person", async (req, res) => {
  try {
    const people = await Person.find();
    res.json(people);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all people
router.get('/', async (req, res) => {
  const people = await Person.find();
  res.json(people);
});

// POST create person
router.post('/', async (req, res) => {
  const person = new Person(req.body);
  await person.save();
  res.json(person);
});

// PUT update person
router.put('/:id', async (req, res) => {
  const person = await Person.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(person);
});

// DELETE person
router.delete('/:id', async (req, res) => {
  await Person.findByIdAndDelete(req.params.id);
  res.json({ message: 'Person deleted' });
});

module.exports = router;