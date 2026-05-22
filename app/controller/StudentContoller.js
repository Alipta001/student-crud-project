

const Student = require("../models/student");

class StudentController {
  //create student
  async createStudent(req, res) {
    try {
      const { firstName, lastName,age, address, phoneNo, studentImg, desc } =
        req.body;

      const student = new Student({
        firstName,
        lastName,
        age,
        address,
        phoneNo,
        studentImg,
        desc,
      });

      const data = await student.save();

      return res.status(201).json({
        status: true,
        message: "Student Created Successfully",
        data: data,
      });
    } catch (err) {
      return res.status(500).json({
        status: false,
        message: "Something went wrong",
        error: err.message,
      });
    }
  }

  //display all student
  async getAllStudents(req, res) {
    try {
      const students = await Student.find();

      return res.status(200).json({
        status: true,
        totalStudent: students.length,
        data: students,
      });
    } catch (err) {
      return res.status(500).json({
        status: false,
        message: "Something went wrong",
        error: err.message,
      });
    }
  }

  //display single student
  async getSingleStudent(req, res) {
    try {
      const id = req.params.id;

      const student = await Student.findById(id);

      if (!student) {
        return res.status(404).json({
          status: false,
          message: "Student not found",
        });
      }

      return res.status(200).json({
        status: true,
        data: student,
      });
    } catch (err) {
      return res.status(500).json({
        status: false,
        message: "Something went wrong",
        error: err.message,
      });
    }
  }

  //Update
  async updateStudent(req, res) {
    try {
      const id = req.params.id;
      const updatedData = req.body;
      const student = await Student.findByIdAndUpdate(id, updatedData, {
        new: true,
      });

      if (!student) {
        return res.status(404).json({
          status: false,
          message: "Student not found",
        });
      }

      return res.status(200).json({
        status: true,
        message: "Student Updated Successfully",
        data: student,
      });
    } catch (err) {
      return res.status(500).json({
        status: false,
        message: "Something went wrong",
        error: err.message,
      });
    }
  }

  //Delete
  async deleteStudent(req, res) {
    try {
      const id = req.params.id;

      const student = await Student.findByIdAndDelete(id);
      if (!student) {
        return res.status(404).json({
          status: false,
          message: "Student not found",
        });
      }

      return res.status(200).json({
        status: true,
        message: "Student Deleted Successfully",
      });
    } catch (err) {
      return res.status(500).json({
        status: false,
        message: "Something went wrong",
        error: err.message,
      });
    }
  }
}

module.exports = new StudentController();
