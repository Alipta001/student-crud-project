const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const StudentSchema = new Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  age:{
    type: Number
  },
  address:{
    type: String,
  },
  phoneNo:{
    type: Number
  },
  studentImg: {
    type: String,
    default: "image",
  },
  desc: {
    type: String,
    required: true,
  },
});

const StudentModel = mongoose.model("student", StudentSchema);
module.exports = StudentModel;
