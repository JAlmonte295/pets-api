const Pet = require('../models/pet');
const express = require('express');
const router = express.Router();


router.post('/', async (req, res) => {
    // res.json({ message: 'Create Route'});
    try {
        const createdPet = await Pet.create(req.body);
        res.status(201).json(createdPet);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    // res.json({ message: 'Get Route'});
    try {
        const foundPets = await Pet.find({});
        res.status(200).json(foundPets);
        } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/:petid', async (req, res) => {
    // res.json({ message: `Show route with the param ${req.params.petid}`});
    try {
    const foundPet = await Pet.findById(req.params.petid);
    if (!foundPet) {
        res.status(404);
        throw new Error('Pet not found');
        }
    res.status(200).json(foundPet);
        }
    catch (err) {
        if (res.statusCode === 404) {
        res.json({ error: err.message });
        } else {
        res.status(500).json({ error: err.message });
        }
    };
});

router.delete('/:petid', async (req, res) => {
    // res.json({ message: `Delete route with the param ${req.params.petid}`});
    try {
    const deletedPet = await Pet.findByIdAndDelete(req.params.petid);
    if (!deletedPet) {
        res.status(404);
        throw new Error('Pet not found');
        }
    res.status(200).json(deletedPet);
        }
    catch (err) {
        if (res.statusCode === 404) {
        res.json({ error: err.message });
        } else {
        res.status(500).json({ error: err.message });
        }
    };
});

router.put('/:petid', async (req, res) => {
    // res.json({ message: `Update route with the param ${req.params.petid}`});
    try {
        const updatedPet = await Pet.findByIdAndUpdate(req.params.petid, req.body, {new: true});
        if (!updatedPet) {
            res.status(404);
            throw new Error('Pet not found');
        }
        res.status(200).json(updatedPet);
        } catch (err) {
            if (res.statusCode === 404) {
        res.json({ error: err.message });
        } else {
        res.status(500).json({ error: err.message });
        }
    };
});

module.exports = router;