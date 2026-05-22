const express = require('express');
const StudentContoller = require('../controller/StudentContoller');


const router= express.Router();

router.post('/create', StudentContoller.createStudent);
router.get('/all-student', StudentContoller.getAllStudents);
router.get('/:id', StudentContoller.getSingleStudent);
router.put('/update/:id', StudentContoller.updateStudent);
router.post('/delete', StudentContoller.deleteStudent);

module.exports =router;