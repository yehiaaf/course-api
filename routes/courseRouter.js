const express = require('express');
const Course = require('../models/Course');
const router = express.Router();

router.post('/', async (req, res) => {
    const newCourse = await Course.create(req.body);
    res.status(201).send(newCourse);
});

router.get('/', async (req, res) => {
    const allCourses = await Course.find();
    res.send(allCourses);
});

router.get('/:id', async (req, res) => {
    const course = await Course.findById(req.params.id);

    if (!course) {
        return res.status(404).json({ message: 'Course not found' });
    }

    res.send(course);
});

router.put('/:id', async (req, res) => {
    const result = await Course.updateOne({ _id: req.params.id }, { $set: req.body });

    if (result.matchedCount === 0) {
        return res.status(404).json({ message: 'Course not found' });
    }

    res.json({ message: 'Course updated successfully', result });
});

router.delete('/:id', async (req, res) => {
    const result = await Course.deleteOne({ _id: req.params.id });

    if (result.deletedCount === 0) {
        return res.status(404).json({ message: 'Course not found' });
    }

    res.json({ message: 'Course deleted successfully', result });
});

module.exports = router;
